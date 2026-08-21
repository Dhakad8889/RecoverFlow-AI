import { prisma } from "../config/db.js";
import { detectRevenueAtRisk } from "../services/detectionAgent.js";
import { diagnoseAndDecide } from "../services/diagnosisDecisionAgent.js";
import { checkPolicy } from "../services/policyGuard.js";
import { executeRecoveryAction } from "../services/executionAgent.js";
import { calculateRecoveryMetrics } from "../utils/recoveryRateCalculator.js";

export async function listCases(req, res, next) {
  try {
    const cases = await prisma.recoveryCase.findMany({
      include: { customer: true, transaction: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(cases);
  } catch (err) { next(err); }
}

export async function getCaseAuditTrail(req, res, next) {
  try {
    const logs = await prisma.auditLog.findMany({
      where: { recoveryCaseId: req.params.id },
      orderBy: { createdAt: "asc" },
    });
    res.json(logs);
  } catch (err) { next(err); }
}

export async function runDetection(req, res, next) {
  try {
    const created = await detectRevenueAtRisk();
    res.json({ created: created.length, cases: created });
  } catch (err) { next(err); }
}

// Runs one case through diagnosis -> decision -> policy -> execution.
export async function processCase(req, res, next) {
  try {
    const { id } = req.params;
    await diagnoseAndDecide(id);
    const policy = await checkPolicy(id);
    if (!policy.allowed) {
      return res.json({ status: "blocked", reason: policy.reason });
    }
    const result = await executeRecoveryAction(id);
    res.json({ status: "executed", result });
  } catch (err) { next(err); }
}

export async function getMetrics(req, res, next) {
  try {
    res.json(await calculateRecoveryMetrics());
  } catch (err) { next(err); }
}
