import {
  createWithdrawal,
  updateWithdrawalStatus,
} from "../services/withdrawalService.js";

export const createWithdrawalController = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    const withdrawal = await createWithdrawal(userId, amount);

    res.status(201).json({
      success: true,
      message: "Withdrawal request created successfully",
      data: withdrawal,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateWithdrawalStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const withdrawal = await updateWithdrawalStatus(id, status);

    res.status(200).json({
      success: true,
      message: "Withdrawal status updated successfully",
      data: withdrawal,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
