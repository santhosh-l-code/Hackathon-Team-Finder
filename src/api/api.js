// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to attach token
api.interceptors.request.use((request) => {
  const storedUser = localStorage.getItem("userInfo"); // ✅ use exact key you saved
  if (storedUser) {
    const userInfo = JSON.parse(storedUser);
    if (userInfo?.jwtToken) {
      request.headers.Authorization = `Bearer ${userInfo.jwtToken}`;
    }
  }
  return request;
});

export default api;
