import { Router } from "express";
import {
  listCases,
  getCaseAuditTrail,
  runDetection,
  processCase,
  getMetrics,
} from "../controllers/recoveryController.js";

const router = Router();

router.get("/cases", listCases);
router.get("/cases/:id/audit", getCaseAuditTrail);
router.post("/detect", runDetection);
router.post("/cases/:id/process", processCase);
router.get("/metrics", getMetrics);

export default router;
