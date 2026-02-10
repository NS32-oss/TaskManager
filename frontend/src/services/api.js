import apiClient from "./apiClient";

// Auth API calls
export const authAPI = {
  register: (data) => apiClient.post("/auth/register", data),
  login: (data) => apiClient.post("/auth/login", data),
};

// Task API calls
export const taskAPI = {
  createTask: (data) => apiClient.post("/tasks", data),
  getAllTasks: () => apiClient.get("/tasks"),
  getTaskById: (id) => apiClient.get(`/tasks/${id}`),
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),
};

// User API calls
export const userAPI = {
  getAllUsers: () => apiClient.get("/users"),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  deleteUser: (id) => apiClient.delete(`/users/${id}`),
};

export default apiClient;
