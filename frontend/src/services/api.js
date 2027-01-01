
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: "Unable to process server response.",
  }));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

const api = {
  get(endpoint) {
    return apiRequest(endpoint, {
      method: "GET",
    });
  },

  post(endpoint, body = {}) {
    return apiRequest(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  postForm(endpoint, formData) {
    return apiRequest(endpoint, {
      method: "POST",
      body: formData,
    });
  },

  patch(endpoint, body = {}) {
    return apiRequest(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },

  patchForm(endpoint, formData) {
    return apiRequest(endpoint, {
      method: "PATCH",
      body: formData,
    });
  },
};

export default api;
