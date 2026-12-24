import { request } from "./api.js";

export function createComplaint(complaint) {
  return request("/complaints", { method: "POST", body: complaint });
}

export function getComplaints(filters = {}) {
  const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  return request(`/complaints?${params}`);
}

export function getComplaintById(id) {
  return request(`/complaints/${encodeURIComponent(id)}`);
}

export function updateComplaint(id, updates) {
  return request(`/complaints/${encodeURIComponent(id)}`, { method: "PUT", body: updates });
}

export function deleteComplaint(id) {
  return request(`/complaints/${encodeURIComponent(id)}`, { method: "DELETE" });
}
