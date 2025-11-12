import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://localhost:7071";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (email: string, password: string) =>
    api.post("/api/Auth/register", { email, password }),

  login: (email: string, password: string) =>
    api.post("/api/Auth/login", { email, password }),
};

// Locations API
export const locationsAPI = {
  getAll: () => api.get("/api/Locations"),

  getById: (id: number) => api.get(`/api/Locations/${id}`),

  create: (data: { name: string; latitude: number; longitude: number }) =>
    api.post("/api/Locations", data),

  update: (
    id: number,
    data: { name: string; latitude: number; longitude: number }
  ) => api.put(`/api/Locations/${id}`, data),

  delete: (id: number) => api.delete(`/api/Locations/${id}`),
};

// Weather API
export const weatherAPI = {
  getAll: () => api.get("/api/Weather"),

  getByLocationId: (locationId: number) =>
    api.get(`/api/Weather/${locationId}`),

  // create: (
  //   locationId: number,
  //   data: {
  //     temperature: number;
  //     humidity: number;
  //     windSpeed: number;
  //     precipitation: number;
  //   }
  // ) => api.post(`/api/Weather/${locationId}`, data),

  // Create new weather record for a location
  add: (
    locationId: number,
    data: {
      temperature: number;
      humidity: number;
      windSpeed: number;
      precipitation: number;
    }
  ) => api.post(`/api/Weather/${locationId}`, data),

  // Alias for add — backend handles upsert logic (create or update)
  addOrUpdate: (
    locationId: number,
    data: {
      temperature: number;
      humidity: number;
      windSpeed: number;
      precipitation: number;
    }
  ) => api.post(`/api/Weather/${locationId}`, data),
};

export default api;
