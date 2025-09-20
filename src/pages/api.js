import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5026/api", // change to your backend URL
});

// Request interceptor to add JWT to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor to handle 401 and refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      const token = localStorage.getItem("token");
      if (refreshToken && token) {
        try {
          const response = await axios.post(
            "http://localhost:5026/api/auth/refresh",
            { token, refreshToken }
          );
          const { token: newToken, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem("token", newToken);
          localStorage.setItem("refreshToken", newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axios(originalRequest);
        } catch {
          localStorage.removeItem("token");
          localStorage.removeItem("refreshToken");
          window.location.href = "/login"; // force login
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
