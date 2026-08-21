import axios from "axios";

// Every other service file imports this instead of calling axios directly —
// one place to change the base URL, add auth headers, or handle errors globally.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api",
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API error:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);
