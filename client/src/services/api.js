import axios from "axios";

// Base Axios instance configured for the local Express backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Automatically attach JWT token (if logged in) to API requests
api.interceptors.request.use((config) => {
  try {
    const saved = localStorage.getItem("shopsphere_user");
    const user = saved ? JSON.parse(saved) : null;
    if (user?.token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  } catch {
    // Ignore storage read errors
  }
  return config;
});

export default api;
