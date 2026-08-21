// Run with: node server/prisma/seed.js
// Creates synthetic customers + a realistic mix of succeeded/failed/abandoned transactions
// so you can run the detection -> ... -> metrics loop against real (sandbox) data, not fixtures.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const FAILURE_TYPES = ["temporary", "insufficient_funds", "expired_card", "abandoned"];

function randomAmount() {
  return Math.round((Math.random() * 9000 + 500) / 10) * 10;
}

async function main() {
  for (let i = 0; i < 40; i++) {
    const customer = await prisma.customer.create({
      data: {
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
      },
    });

    // A few successful purchases to build history
    const priorSuccesses = Math.floor(Math.random() * 6);
    for (let j = 0; j < priorSuccesses; j++) {
      await prisma.transaction.create({
        data: { customerId: customer.id, amount: randomAmount(), status: "succeeded" },
      });
    }

    // One at-risk transaction per customer
    const isAbandoned = Math.random() < 0.4;
    await prisma.transaction.create({
      data: {
        customerId: customer.id,
        amount: randomAmount(),
        status: isAbandoned ? "abandoned" : "failed",
        failureType: isAbandoned
          ? "abandoned"
          : FAILURE_TYPES[Math.floor(Math.random() * (FAILURE_TYPES.length - 1))],
      },
    });
  }
  console.log("Seeded 40 customers with transaction history + at-risk cases");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
