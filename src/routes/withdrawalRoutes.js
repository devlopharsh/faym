import express from "express";
import {
  createWithdrawalController,
  updateWithdrawalStatusController,
} from "../controllers/withdrawalController.js";

const router = express.Router();

router.post("/", createWithdrawalController);

router.patch("/:id/status", updateWithdrawalStatusController);

export default router;
