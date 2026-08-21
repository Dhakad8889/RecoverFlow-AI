// Run with: node src/jobs/batchProcessor.js
// Detects new at-risk cases, then runs diagnosis -> policy -> execution on every open case.
import { prisma } from "../config/db.js";
import { detectRevenueAtRisk } from "../services/detectionAgent.js";
import { diagnoseAndDecide } from "../services/diagnosisDecisionAgent.js";
import { checkPolicy } from "../services/policyGuard.js";
import { executeRecoveryAction } from "../services/executionAgent.js";
import { calculateRecoveryMetrics } from "../utils/recoveryRateCalculator.js";
import { logger } from "../utils/logger.js";

async function run() {
  const created = await detectRevenueAtRisk();
  logger.info(`Detected ${created.length} new at-risk cases`);

  const openCases = await prisma.recoveryCase.findMany({ where: { status: "open" } });
  for (const c of openCases) {
    await diagnoseAndDecide(c.id);
    const policy = await checkPolicy(c.id);
    if (policy.allowed) {
      await executeRecoveryAction(c.id);
    }
  }

  const metrics = await calculateRecoveryMetrics();
  logger.info("Batch complete", metrics);
  process.exit(0);
}

run().catch((err) => {
  logger.error(err);
  process.exit(1);
});
