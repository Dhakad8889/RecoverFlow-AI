import { prisma } from "../config/db.js";

export async function calculateRecoveryMetrics() {
  const cases = await prisma.recoveryCase.findMany();

  const totalAtRisk = cases.reduce((sum, c) => sum + c.revenueAtRisk, 0);
  const totalRecovered = cases.reduce((sum, c) => sum + c.amountRecovered, 0);

  return {
    totalCases: cases.length,
    totalAtRisk,
    totalRecovered,
    stillOpen: cases.filter((c) => c.status === "open").length,
    notRecovered: cases.filter((c) => c.status === "not_recovered").length,
    recoveryRatePercent: totalAtRisk ? Number(((totalRecovered / totalAtRisk) * 100).toFixed(1)) : 0,
  };
}
