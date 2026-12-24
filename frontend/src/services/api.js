const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

// Shared Fetch wrapper. Throws an Error whose fieldErrors holds validation messages.
export async function request(path, { body, ...options } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api${path}`, {
      ...options,
      ...(body && {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running.");
  }

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    const error = new Error(result?.message || `Request failed (${response.status})`);
    error.fieldErrors = result?.errors ?? {};
    throw error;
  }
  return result.data;
}
