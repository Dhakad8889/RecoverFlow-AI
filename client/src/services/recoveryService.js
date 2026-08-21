import { api } from "./api";

export const recoveryService = {
  listCases: () => api.get("/recovery/cases").then((r) => r.data),
  getAuditTrail: (caseId) => api.get(`/recovery/cases/${caseId}/audit`).then((r) => r.data),
  runDetection: () => api.post("/recovery/detect").then((r) => r.data),
  processCase: (caseId) => api.post(`/recovery/cases/${caseId}/process`).then((r) => r.data),
  getMetrics: () => api.get("/recovery/metrics").then((r) => r.data),
};
