import { prisma } from "../config/db.js";
import { getRecoveryVerdict } from "./claudeService.js";

// Builds case context, asks Claude to diagnose + recommend an action, stores the verdict.
export async function diagnoseAndDecide(recoveryCaseId) {
  const recoveryCase = await prisma.recoveryCase.findUnique({
    where: { id: recoveryCaseId },
    include: { customer: { include: { transactions: true } }, transaction: true },
  });

  const context = {
    amount: recoveryCase.revenueAtRisk,
    failureType: recoveryCase.transaction.failureType,
    priorSuccessfulPurchases: recoveryCase.customer.transactions.filter(
      (t) => t.status === "succeeded"
    ).length,
    attemptsMade: recoveryCase.attemptsMade,
  };

  const verdict = await getRecoveryVerdict(context);

  await prisma.recoveryCase.update({
    where: { id: recoveryCaseId },
    data: { diagnosis: verdict.diagnosis, recommendedAction: verdict.recommendedAction },
  });

  await prisma.auditLog.create({
    data: {
      recoveryCaseId,
      agent: "diagnosis_decision",
      action: `recommended_${verdict.recommendedAction}`,
      reason: verdict.diagnosis,
      result: verdict.recoveryLikelihood,
    },
  });

  return verdict;
}
