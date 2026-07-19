import { processAdvancePayouts } from "../services/advancePayoutService.js";
import asyncHandler from "../utils/asyncHandler.js";
import sendResponse from "../utils/sendResponse.js";

export const runAdvancePayout = asyncHandler(async (req, res) => {
  const result = await processAdvancePayouts();

  return sendResponse(
    res,
    200,
    true,
    "Advance payout processed successfully",
    result,
  );
});
