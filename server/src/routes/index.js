import { Router } from "express";
import recoveryRoutes from "./recoveryRoutes.js";

const router = Router();
router.use("/recovery", recoveryRoutes);

export default router;
