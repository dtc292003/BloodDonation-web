import authApi from "../api/authApi.js";
import { getMyPermissions } from "../api/permissionApi.js";
import { extractPermissionCodes } from "../constants/permissions.js";
import { isValidRole } from "../constants/roles.js";

const KEY = "bd_refresh_token";
const empty = {
  accessToken: null,
  role: null,
  userId: null,
  fullName: "",
  email: "",
  permissions: [],
  isRestoringSession: false,
};
let snapshot = {
  ...empty,
  isRestoringSession: Boolean(sessionStorage.getItem(KEY)),
};
let revision = 0;
let pending = null;
const listeners = new Set();
export const getSession = () => snapshot;
export const getRevision = () => revision;
export function subscribeSession(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function publish(next) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}
export function clearSession() {
  revision += 1;
  sessionStorage.removeItem(KEY);
  publish({ ...empty });
}
function validate(data) {
  if (
    data?.mustChangePassword ||
    !isValidRole(data?.role) ||
    !Number.isInteger(data.userId) ||
    data.userId <= 0 ||
    typeof data.accessToken !== "string" ||
    !data.accessToken.trim() ||
    typeof data.refreshToken !== "string" ||
    !data.refreshToken.trim()
  ) {
    throw new Error("Phản hồi phiên đăng nhập không hợp lệ.");
  }
}
function revokeQuietly(token) {
  if (typeof token === "string" && token) authApi.logout(token).catch(() => {});
}
async function accept(data, expected) {
  // Nếu login/refresh cũ trả về sau logout, không khôi phục phiên đó.
  if (revision !== expected) {
    revokeQuietly(data?.refreshToken);
    throw new Error("Phiên đăng nhập đã thay đổi.");
  }
  validate(data);
  sessionStorage.setItem(KEY, data.refreshToken);
  const permissions = extractPermissionCodes(
    await getMyPermissions(data.accessToken),
    data.role,
  );
  if (revision !== expected) throw new Error("Phiên đăng nhập đã thay đổi.");
  publish({
    accessToken: data.accessToken,
    role: data.role,
    userId: data.userId,
    fullName: data.fullName || "",
    email: data.email || "",
    permissions,
    isRestoringSession: false,
  });
  return snapshot;
}
export async function startSession(data) {
  clearSession();
  const expected = revision;
  try {
    return await accept(data, expected);
  } catch (error) {
    if (revision === expected) {
      revokeQuietly(sessionStorage.getItem(KEY));
      clearSession();
    }
    throw error;
  }
}
export function refreshSession() {
  const expected = revision;
  if (pending?.revision === expected) return pending.promise;
  const saved = sessionStorage.getItem(KEY);
  if (!saved) return Promise.reject(new Error("Không còn phiên đăng nhập."));
  const previous = snapshot;
  const promise = (async () => {
    try {
      const data = await authApi.refresh(saved);
      if (revision !== expected) {
        revokeQuietly(data?.refreshToken);
        throw new Error("Phiên đăng nhập đã thay đổi.");
      }
      if (
        previous.userId !== null &&
        (data.userId !== previous.userId || data.role !== previous.role)
      ) {
        revokeQuietly(data.refreshToken);
        throw new Error("Danh tính phiên đăng nhập đã thay đổi.");
      }
      return await accept(data, expected);
    } catch (error) {
      if (revision === expected) {
        revokeQuietly(sessionStorage.getItem(KEY));
        clearSession();
      }
      throw error;
    }
  })().finally(() => {
    if (pending?.promise === promise) pending = null;
  });
  pending = { revision: expected, promise };
  return promise;
}
export async function logoutSession() {
  const token = sessionStorage.getItem(KEY);
  clearSession();
  // Nếu đang rotate, nhánh stale trong refreshSession thu hồi token mới khi nhận được.
  if (token) await authApi.logout(token);
}
export function updateSessionProfile(user) {
  if (snapshot.userId === user.userId)
    publish({ ...snapshot, fullName: user.fullName });
}
