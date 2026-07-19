import { processAdvancePayouts } from "../services/advancePayoutService.js";

export const runAdvancePayout = async (req, res) => {
  try {
    const result = await processAdvancePayouts();

    res.status(200).json({
      success: true,
      message: "Advance payout processed successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
