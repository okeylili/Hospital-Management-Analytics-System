import { http } from "./http";

export const hospitalApi = {
  getDashboard: () => http.get("/analytics/dashboard-summary"),
  getRevenue: () => http.get("/analytics/revenue"),
  getDiseaseStats: () => http.get("/analytics/disease-stats"),
  getTopDoctors: () => http.get("/analytics/top-doctors?limit=10"),
  getPatientsPerDepartment: (params) => http.get("/analytics/patients-per-department", { params }),
  get: (resource) => http.get(`/${resource}`),
  create: (resource, payload) => http.post(`/${resource}`, payload)
};
