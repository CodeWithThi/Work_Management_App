// src/services/apiClient.js
import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3069/api/v1",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * REQUEST INTERCEPTOR
 * - CHỈ attach token
 * - KHÔNG return object lạ
 */
apiClient.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = "Bearer " + token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR (ONLY ONE)
 * - Handle 401
 * - Return SAFE OBJECT
 */
apiClient.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    var status = 0;

    if (error && error.response) {
      status = error.response.status;
    }

    if (status === 401) {
      localStorage.removeItem("accessToken");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.resolve({
      ok: false,
      status: status,
      message:
        (error &&
          error.response &&
          error.response.data &&
          error.response.data.message) ||
        "API error",
      data: (error && error.response && error.response.data) || null,
    });
  }
);

export default apiClient;
