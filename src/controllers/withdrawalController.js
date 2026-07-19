import {
  createWithdrawal,
  updateWithdrawalStatus,
} from "../services/withdrawalService.js";

import asyncHandler from "../utils/asyncHandler.js";
import sendResponse from "../utils/sendResponse.js";
import {
  validateRequiredFields,
  validatePositiveNumber,
} from "../validations/commonValidation.js";

export const createWithdrawalController = asyncHandler(async (req, res) => {
  const { userId, amount } = req.body;

  validateRequiredFields({
    userId,
    amount,
  });

  validatePositiveNumber(amount, "Amount");

  const withdrawal = await createWithdrawal(userId, amount);

  return sendResponse(
    res,
    201,
    true,
    "Withdrawal request created successfully",
    withdrawal,
  );
});

export const updateWithdrawalStatusController = asyncHandler(
  async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    validateRequiredFields({ status });

    const withdrawal = await updateWithdrawalStatus(id, status);

    return sendResponse(
      res,
      200,
      true,
      "Withdrawal status updated successfully",
      withdrawal,
    );
  },
);
