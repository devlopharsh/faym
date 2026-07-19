import Sale from "../models/Sale.js";
import { reconcileSale } from "../services/reconciliationService.js";
import asyncHandler from "../utils/asyncHandler.js";
import sendResponse from "../utils/sendResponse.js";
import {
  validateRequiredFields,
  validatePositiveNumber,
} from "../validations/commonValidation.js";

export const createSale = asyncHandler(async (req, res) => {
  const { user, brand, earning } = req.body;

  validateRequiredFields({
    user,
    brand,
    earning,
  });

  validatePositiveNumber(earning, "Earning");

  const sale = await Sale.create({
    user,
    brand,
    earning,
  });

  return sendResponse(res, 201, true, "Sale created successfully", sale);
});

export const reconcileSaleController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  validateRequiredFields({ status });

  const sale = await reconcileSale(id, status);

  return sendResponse(res, 200, true, "Sale reconciled successfully", sale);
});
