import axios from "axios";

// Keep shared API settings in one Axios instance.
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// A request interceptor runs before every request sent by this instance.
api.interceptors.request.use(
  (config) => {
    // Demo only: localStorage is JavaScript-accessible. Prefer a secure,
    // HttpOnly, SameSite cookie when your backend supports cookie auth.
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log the method and path, but never log tokens, headers, or request data.
    const method = config.method?.toUpperCase() ?? "UNKNOWN";
    const path = config.url?.split("?")[0] ?? "(unknown path)";
    console.info(`[API request] ${method} ${path}`);

    // Returning config allows Axios to continue with the request.
    return config;
  },
  (error) => {
    console.error("[API] Could not prepare request:", error.message);
    return Promise.reject(error);
  },
);

// A response interceptor runs before the response reaches the calling code.
api.interceptors.response.use(
  (response) => {
    const method = response.config.method?.toUpperCase() ?? "UNKNOWN";
    const path = response.config.url?.split("?")[0] ?? "(unknown path)";

    console.info(
      `[API response] ${method} ${path} - ${response.status}`,
    );

    // Pass the response through so callers can read response.data.
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const method = error.config?.method?.toUpperCase() ?? "UNKNOWN";
    const path = error.config?.url?.split("?")[0] ?? "(unknown path)";

    if (status === 401) {
      // The server did not accept the credentials; the app can start sign-in
      // or token-refresh logic here.
      console.warn("[API] Authentication required or the token has expired.");
    } else if (status === 403) {
      // The user is known, but is not allowed to perform this operation.
      console.warn("[API] You do not have permission to perform this action.");
    } else if (!error.response) {
      // No response often means a network error, CORS issue, or timeout.
      console.warn("[API] No response received from the server.");
    }

    // Log only a small, safe summary; Axios errors may contain request config.
    console.error("[API error]", {
      method,
      path,
      status: status ?? "no response",
      message: error.message,
    });

    // Keep the rejection so the calling component can show its own error UI.
    return Promise.reject(error);
  },
);

// Example API function. Its caller can catch the rejected request if needed.
export async function getProfile() {
  const response = await api.get("/profile");
  return response.data;
}

export default api;
