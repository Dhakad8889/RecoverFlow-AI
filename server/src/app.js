import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => res.json({ ok: true }));

app.use(errorHandler);

export default app;
