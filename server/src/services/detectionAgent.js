import { prisma } from "../config/db.js";

// Scans transactions for revenue-at-risk events and opens a RecoveryCase for each.
export async function detectRevenueAtRisk() {
  const atRiskTransactions = await prisma.transaction.findMany({
    where: { status: { in: ["failed", "abandoned"] }, recoveryCase: null },
    include: { customer: true },
  });

  const created = [];
  for (const txn of atRiskTransactions) {
    const recoveryCase = await prisma.recoveryCase.create({
      data: {
        customerId: txn.customerId,
        transactionId: txn.id,
        revenueAtRisk: txn.amount,
      },
    });
    await prisma.auditLog.create({
      data: {
        recoveryCaseId: recoveryCase.id,
        agent: "detection",
        action: "case_opened",
        reason: `Transaction ${txn.status} (${txn.failureType || "unknown"})`,
      },
    });
    created.push(recoveryCase);
  }
  return created;
}
