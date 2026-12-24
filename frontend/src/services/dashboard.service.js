import { request } from "./api.js";

export function getDashboardStats() {
  return request("/dashboard");
}
