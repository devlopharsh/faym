import express from "express";

import saleRoutes from "./saleRoutes.js";
import userRoutes from "./userRoutes.js";
import payoutRoutes from "./payoutRoutes.js";
import withdrawalRoutes from "./withdrawalRoutes.js";

const router = express.Router();

router.use("/sales", saleRoutes);
router.use("/user", userRoutes);
router.use("/payouts", payoutRoutes);
router.use("/withdrawals", withdrawalRoutes);

export default router;