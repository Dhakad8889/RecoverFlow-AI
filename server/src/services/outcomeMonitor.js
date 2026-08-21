import { prisma } from "../config/db.js";
import { getPaymentLinkStatus } from "./razorpayService.js";

export async function checkOutcome(recoveryCaseId, paymentLinkId) {
  const link = await getPaymentLinkStatus(paymentLinkId);
  const recovered = link.status === "paid";

  const recoveryCase = await prisma.recoveryCase.update({
    where: { id: recoveryCaseId },
    data: {
      status: recovered ? "recovered" : "not_recovered",
      amountRecovered: recovered ? link.amount_paid / 100 : 0,
    },
  });

  await prisma.auditLog.create({
    data: {
      recoveryCaseId,
      agent: "outcome_monitor",
      action: recovered ? "recovered" : "not_recovered",
      result: `Amount: ${recoveryCase.amountRecovered}`,
    },
  });

  return recoveryCase;
}
