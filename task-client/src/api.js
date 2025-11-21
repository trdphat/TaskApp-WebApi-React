import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5056/api", 
});

export const getTasks = (status = "All") =>
  api.get("/Tasks", { params: { status } });

export const createTask = (task) => api.post("/Tasks", task);
export const updateTask = (id, task) => api.put(`/Tasks/${id}`, task);
export const deleteTask = (id) => api.delete(`/Tasks/${id}`);
