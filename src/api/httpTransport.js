import axios from "axios";

// Client không interceptor: auth và tải quyền trong quá trình refresh.
export const BASE_URL = (import.meta.env?.VITE_API_BASE_URL || "http://localhost:3000/api").replace(/\/+$/, "");
export const httpTransport = axios.create({ baseURL: BASE_URL, timeout: 15000 });
