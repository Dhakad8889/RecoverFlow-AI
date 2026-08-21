import { prisma } from "../config/db.js";

const MAX_ATTEMPTS = 3;

// Returns { allowed: boolean, reason: string }. This is the only place limits are enforced —
// change MAX_ATTEMPTS here, not in the agents.
export async function checkPolicy(recoveryCaseId) {
  const recoveryCase = await prisma.recoveryCase.findUnique({ where: { id: recoveryCaseId } });

  let result;
  if (recoveryCase.attemptsMade >= MAX_ATTEMPTS) {
    result = { allowed: false, reason: `Max attempts (${MAX_ATTEMPTS}) reached` };
  } else if (recoveryCase.recommendedAction === "stop") {
    result = { allowed: false, reason: "AI recommended stop" };
  } else {
    result = { allowed: true, reason: "Within policy limits" };
  }

  await prisma.auditLog.create({
    data: {
      recoveryCaseId,
      agent: "policy_guard",
      action: result.allowed ? "approved" : "blocked",
      reason: result.reason,
    },
  });

  return result;
}
