import axios, { AxiosError, AxiosInstance } from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor - handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refresh_token = localStorage.getItem("refresh_token");
        if (!refresh_token) {
          throw new Error("No refresh token");
        }

        const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
          refresh: refresh_token,
        });

        const { access } = response.data;
        localStorage.setItem("access_token", access);

        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (err) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/";
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  },
);

// API functions
export const authAPI = {
  login: (username: string, password: string) =>
    api.post("/auth/login/", { username, password }),
  register: (data: any) => api.post("/auth/register/register/", data),
  refreshToken: (refresh: string) => api.post("/auth/refresh/", { refresh }),
  getMe: () => api.get("/users/me/"),
};

export const patientAPI = {
  getMe: () => api.get("/patients/me/"),
  getById: (id: string) => api.get(`/patients/${id}/`),
  list: () => api.get("/patients/"),
  create: (data: any) => api.post("/patients/", data),
};

export const pepAPI = {
  list: () => api.get("/pep-entries/"),
  getByPatient: (patientId: string) =>
    api.get(`/pep-entries/by_patient/?patient_id=${patientId}`),
  create: (data: any) => api.post("/pep-entries/", data),
  update: (id: string, data: any) => api.put(`/pep-entries/${id}/`, data),
  delete: (id: string) => api.delete(`/pep-entries/${id}/`),
};

export const appointmentAPI = {
  list: () => api.get("/appointments/"),
  getByPatient: (patientId: string) =>
    api.get(`/appointments/by_patient/?patient_id=${patientId}`),
  create: (data: any) => api.post("/appointments/", data),
  update: (id: string, data: any) => api.put(`/appointments/${id}/`, data),
  delete: (id: string) => api.delete(`/appointments/${id}/`),
};

export const queueAPI = {
  list: () => api.get("/queue/"),
  getCurrent: () => api.get("/queue/current/"),
  updateStatus: (id: string, status: string) =>
    api.patch(`/queue/${id}/update_status/`, { status }),
};

export default api;
