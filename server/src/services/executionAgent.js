import { prisma } from "../config/db.js";
import { createRecoveryLink } from "./razorpayService.js";

export async function executeRecoveryAction(recoveryCaseId) {
  const recoveryCase = await prisma.recoveryCase.findUnique({
    where: { id: recoveryCaseId },
    include: { customer: true },
  });

  let result;
  if (recoveryCase.recommendedAction === "retry_link") {
    const link = await createRecoveryLink({
      amount: recoveryCase.revenueAtRisk,
      customerName: recoveryCase.customer.name,
      customerEmail: recoveryCase.customer.email,
      referenceId: recoveryCase.id,
    });
    result = { type: "retry_link", linkId: link.id, url: link.short_url };
  } else {
    result = { type: recoveryCase.recommendedAction, note: "Reminder/review queued (implement channel)" };
  }

  await prisma.recoveryCase.update({
    where: { id: recoveryCaseId },
    data: { attemptsMade: { increment: 1 } },
  });

  await prisma.auditLog.create({
    data: {
      recoveryCaseId,
      agent: "execution",
      action: `executed_${recoveryCase.recommendedAction}`,
      result: JSON.stringify(result),
    },
  });

  return result;
}
