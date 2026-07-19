import express from "express";
import {
  createSale,
  reconcileSaleController,
} from "../controllers/saleController.js";

const router = express.Router();

router.post("/", createSale);

router.patch("/:id/reconcile", reconcileSaleController);

export default router;
