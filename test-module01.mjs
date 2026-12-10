import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPassword } from "./src/components/registration/registrationUtils.js";
import { getApiErrorMessage } from "./src/utils/apiError.js";
import { ROLE_VALUES, getRolePath, isValidRole } from "./src/constants/roles.js";
import { ADMIN_PERMISSIONS, STAFF_PERMISSIONS, PERMISSION_VALUES, extractPermissionCodes, hasRequiredPermissions } from "./src/constants/permissions.js";
import { INITIAL_MEDICAL_FORM, buildMedicalRegistrationPayload, validateMedicalRegistration } from "./src/utils/medicalRegistration.js";
import { joinAddress, validateAddress, selectProvince, selectWard } from "./src/utils/address.js";
import { INITIAL_USER_FORM, buildUserRegistrationPayload, validateUserRegistration } from "./src/utils/userRegistration.js";
import { getProvinces, getWards } from "./src/api/addressApi.js";
import { httpTransport } from "./src/api/httpTransport.js";

const storage = new Map();
Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: key => storage.delete(key),
} });
const session = await import("./src/utils/sessionStore.js");
const { default: axiosClient } = await import("./src/api/axiosClient.js");
const fake = (suffix = "1", role = "STAFF") => ({ accessToken: `access-${suffix}`, refreshToken: `refresh-${suffix}`, role, userId: 7, email: "staff@example.test", fullName: "Test", mustChangePassword: false });
const response = (config, data) => ({ config, data, status: 200, statusText: "OK", headers: {} });
function installTransport({ refresh = () => fake("2"), permissions = () => [{ permissionCode: "STAFF_CHECK_IN" }], logout = () => ({}) } = {}) {
  httpTransport.defaults.adapter = async config => {
    if (config.url === "/auth/refresh") return response(config, await refresh(config));
    if (config.url === "/permissions/me") return response(config, await permissions(config));
    if (config.url === "/auth/logout") return response(config, await logout(config));
    throw new Error(`Unexpected URL: ${config.url}`);
  };
}
function unauthorized(config, status = 401) { return Object.assign(new Error(`HTTP ${status}`), { config, response: { status, data: {} } }); }

test("4 roles, 14 permissions and unknown role rejected", () => {
  assert.equal(ROLE_VALUES.length, 4); assert.equal(getRolePath("STAFF"), "/staff");
  assert.equal(isValidRole("SUPER_ADMIN"), false); assert.equal(PERMISSION_VALUES.length, 14);
  assert.equal(ADMIN_PERMISSIONS.length, 6); assert.equal(STAFF_PERMISSIONS.length, 8);
});
test("catalog is not granted permissions; all/any guards", () => {
  const granted = extractPermissionCodes([{permissionCode:"STAFF_CHECK_IN"}, {permissionCode:"ADMIN_VIEW_REPORTS"}, {permissionCode:"STAFF_CHECK_IN"}], "STAFF");
  assert.deepEqual(granted,["STAFF_CHECK_IN"]);
  assert.equal(hasRequiredPermissions(granted,["STAFF_CHECK_IN","STAFF_HEALTH_SCREENING"]),false);
  assert.equal(hasRequiredPermissions(granted,["STAFF_CHECK_IN","STAFF_HEALTH_SCREENING"],"any"),true);
  assert.throws(() => extractPermissionCodes({},"STAFF"));
});
test("MEDICAL DTO exact names and required fields", () => {
  const form = {...INITIAL_MEDICAL_FORM, email:" Unit@example.test ", password:"Password123!", confirmPassword:"Password123!", medicalUnitName:"Test Unit", medicalUnitType:"Hospital", unitAddress:"Test address", location:selectWard(selectProvince({code:92,name:"Thành phố Cần Thơ"}),{code:1,name:"Phường Ninh Kiều"}), unitPhone:"0123456789", licenseNumber:"TEST-01", representativeName:"Test Person"};
  const docs = [{name:"license.pdf",size:100},{name:"proof.png",size:100}];
  assert.deepEqual(validateMedicalRegistration(form,docs),{});
  assert.ok(validateMedicalRegistration(form,[]).document);
  assert.ok(validateMedicalRegistration({...form,licenseNumber:""},docs).licenseNumber);
  const payload=buildMedicalRegistrationPayload(form);
  assert.equal(payload.email,"unit@example.test");
  assert.equal(payload.newMedicalUnit.unitAddress,"Test address, Phường Ninh Kiều, Thành phố Cần Thơ");
  assert.deepEqual(Object.keys(payload.newMedicalUnit).sort(),["description","licenseNumber","medicalUnitName","medicalUnitType","representativeName","representativePhone","unitAddress","unitPhone"].sort());
});
test("STAFF login loads real permissions; temporary response cannot create a session",async()=>{
  session.clearSession(); installTransport();
  await session.startSession(fake());
  assert.deepEqual(session.getSession().permissions,["STAFF_CHECK_IN"]);
  assert.equal(session.getSession().userId,7);
  assert.equal(storage.get("bd_refresh_token"),"refresh-1");
  await assert.rejects(session.startSession({role:"STAFF",mustChangePassword:true}));
  assert.equal(session.getSession().accessToken,null);
});
test("refresh is single-flight and replaces token and permissions",async()=>{
  session.clearSession(); let refreshCalls=0; let permissionCalls=0;
  installTransport({refresh:()=>{refreshCalls++;return fake("2");},permissions:()=>{permissionCalls++;return permissionCalls===1?[{permissionCode:"STAFF_CHECK_IN"}]:[];}});
  await session.startSession(fake());
  const [a,b]=await Promise.all([session.refreshSession(),session.refreshSession()]);
  assert.equal(refreshCalls,1);assert.equal(a,b);assert.equal(a.accessToken,"access-2");
  assert.deepEqual(a.permissions,[]);assert.equal(storage.get("bd_refresh_token"),"refresh-2");
});
test("two 401s share one refresh; 403 never refreshes",async()=>{
  session.clearSession();let calls=0;installTransport({refresh:()=>{calls++;return fake("2");}});await session.startSession(fake());
  axiosClient.defaults.adapter=async config=>{
    if(config.url==="/forbidden-test")throw unauthorized(config,403);
    if(config.headers.get("Authorization")==="Bearer access-1")throw unauthorized(config);
    return response(config,{ok:true});
  };
  const results=await Promise.all([axiosClient.get("/a"),axiosClient.get("/b")]);
  assert.equal(results.length,2);assert.equal(calls,1);
  await assert.rejects(axiosClient.get("/forbidden-test"));assert.equal(calls,1);
});
test("logout calls backend and prevents late refresh from reviving session",async()=>{
  session.clearSession();let release;const revoked=[];
  installTransport({refresh:()=>new Promise(resolve=>{release=resolve;}),logout:config=>{revoked.push(JSON.parse(config.data).refreshToken);return{};}});
  await session.startSession(fake());const inFlight=session.refreshSession();
  const rejected=assert.rejects(inFlight);while(!release)await new Promise(resolve=>setTimeout(resolve,0));
  await session.logoutSession();release(fake("2"));await rejected;
  assert.equal(session.getSession().accessToken,null);assert.equal(storage.has("bd_refresh_token"),false);
  assert.ok(revoked.includes("refresh-1"));assert.ok(revoked.includes("refresh-2"));
});
test("failed refresh and invalid permission response fail closed",async()=>{
  session.clearSession();installTransport({refresh:()=>{throw new Error("offline");}});await session.startSession(fake());
  await assert.rejects(session.refreshSession());assert.equal(session.getSession().accessToken,null);assert.equal(storage.size,0);
  installTransport({permissions:()=>({})});await assert.rejects(session.startSession(fake()));assert.equal(session.getSession().accessToken,null);
});


test("address selection resets ward and validates full address length", () => {
  const province = selectProvince({code:92,name:"Thành phố Cần Thơ"});
  const location = selectWard(province,{code:1,name:"Phường Ninh Kiều"});
  assert.equal(joinAddress("  10 Đường A ",location),"10 Đường A, Phường Ninh Kiều, Thành phố Cần Thơ");
  assert.deepEqual(validateAddress("",undefined,false),{});
  assert.ok(validateAddress("",undefined,true).location);
  assert.ok(validateAddress("Đường A",province,false).location);
  assert.ok(validateAddress("",location,true).detail);
  assert.ok(validateAddress("a".repeat(255),location,true).detail);
  assert.equal(selectProvince({code:1,name:"Thành phố Hà Nội"}).wardCode,"");
});
test("USER address stays optional and payload never exposes location fields", () => {
  const form = {...INITIAL_USER_FORM, fullName:"Test User",email:"user@example.test",phoneNumber:"0123456789",dateOfBirth:"2000-01-01",gender:"NAM",password:"Password123!",confirmPassword:"Password123!"};
  assert.deepEqual(validateUserRegistration(form),{});
  assert.equal(buildUserRegistrationPayload(form).address,null);
  const location = selectWard(selectProvince({code:92,name:"Thành phố Cần Thơ"}),{code:1,name:"Phường Ninh Kiều"});
  const payload = buildUserRegistrationPayload({...form,address:"Đường A",location});
  assert.equal(payload.address,"Đường A, Phường Ninh Kiều, Thành phố Cần Thơ");
  assert.equal(Object.hasOwn(payload,"location"),false);
  assert.ok(validateUserRegistration({...form,address:"Đường A"}).location);
});
test("existing Province API requests v2 and filtered wards, rejects bad response", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  try {
    globalThis.fetch = async (url, options) => { calls.push([url,options]); return {ok:true,json:async()=>[{code:2,name:"B"},{code:1,name:"A"}]}; };
    const signal = new AbortController().signal;
    assert.equal((await getProvinces(signal))[0].code,1);
    assert.equal((await getWards("92",signal)).length,2);
    assert.equal(calls[0][0],"https://provinces.open-api.vn/api/v2/p/");
    assert.equal(calls[1][0],"https://provinces.open-api.vn/api/v2/w/?province=92");
    assert.equal(calls[1][1].signal,signal);
    assert.deepEqual(await getWards("",signal),[]);
    globalThis.fetch = async () => ({ok:false,status:503});
    await assert.rejects(getProvinces(signal));
    globalThis.fetch = async () => ({ok:true,json:async()=>({})});
    await assert.rejects(getProvinces(signal));
  } finally { globalThis.fetch = originalFetch; }
});


test("password rules stay unchanged; friendly length error for Unicode", () => {
  const friendly = "Mật khẩu quá dài, vui lòng sử dụng mật khẩu ngắn hơn.";
  assert.ok(checkPassword("a".repeat(7), "a".repeat(7)).password);
  assert.deepEqual(checkPassword("a".repeat(8), "a".repeat(8)), {});
  assert.deepEqual(checkPassword("a".repeat(64), "a".repeat(64)), {});
  assert.ok(checkPassword("a".repeat(65), "a".repeat(65)).password);
  assert.deepEqual(checkPassword("ế".repeat(24), "ế".repeat(24)), {});
  assert.equal(checkPassword("ế".repeat(25), "ế".repeat(25)).password, friendly);
  assert.ok(checkPassword("Password1", "Password2").confirmPassword);
});
test("password byte errors from backend are readable; unrelated errors unchanged", () => {
  const error = (data) => ({ response: { status: 400, data } });
  const friendly = "Mật khẩu quá dài, vui lòng sử dụng mật khẩu ngắn hơn.";
  assert.equal(getApiErrorMessage(error({ message: "Password cannot be longer than 72 bytes" })), friendly);
  assert.equal(getApiErrorMessage(error({ errors: [{ field: "password", defaultMessage: "Must not exceed 72 bytes" }] })), friendly);
  assert.equal(getApiErrorMessage(error({ message: "Mật khẩu vượt quá giới hạn 72 byte" })), friendly);
  assert.equal(getApiErrorMessage(error({ message: "File exceeds 72 bytes" })), "File exceeds 72 bytes");
});
