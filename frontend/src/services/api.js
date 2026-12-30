
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: "Unable to process server response",
  }));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

const api = {
  get(endpoint) {
    return apiRequest(endpoint, { method: "GET" });
  },

  post(endpoint, body = {}) {
    return apiRequest(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
};

export default api;
