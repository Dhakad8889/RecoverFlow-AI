# Architecture

Revenue event -> Detection agent -> Diagnosis/Decision agent (Claude) -> Policy guard
-> Execution agent (Razorpay) -> Outcome monitor -> Recovered / Not recovered -> Audit trail + metrics

See `server/src/services/` for one file per stage, and `server/prisma/schema.prisma`
for how each stage's output is persisted.

Run the full loop over a batch: `node server/src/jobs/batchProcessor.js`
