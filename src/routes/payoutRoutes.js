import express from "express";
import { runAdvancePayout } from "../controllers/payoutController.js";

const router = express.Router();

router.post("/advance", runAdvancePayout);

export default router;
