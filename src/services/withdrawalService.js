import User from "../models/User.js";
import Withdrawal from "../models/Withdrawal.js";
import { WITHDRAWAL_STATUS } from "../constants/enums.js";

const ONE_DAY = 24 * 60 * 60 * 1000;

export async function createWithdrawal(userId, amount) {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  // Check withdrawable balance
  if (user.withdrawableBalance < amount) {
    throw new Error("Insufficient balance");
  }

  // Check 24-hour withdrawal restriction
  if (
    user.lastWithdrawalAt &&
    Date.now() - new Date(user.lastWithdrawalAt).getTime() < ONE_DAY
  ) {
    throw new Error("Only one withdrawal is allowed every 24 hours");
  }

  // Deduct balance
  user.withdrawableBalance -= amount;
  user.lastWithdrawalAt = new Date();

  await user.save();

  // Create withdrawal record
  const withdrawal = await Withdrawal.create({
    user: userId,
    amount,
    status: WITHDRAWAL_STATUS.PENDING,
  });

  return withdrawal;
}

export async function updateWithdrawalStatus(withdrawalId, status) {
  const withdrawal = await Withdrawal.findById(withdrawalId);

  if (!withdrawal) {
    throw new Error("Withdrawal not found");
  }

  // Prevent updating completed withdrawals
  if (withdrawal.status === WITHDRAWAL_STATUS.SUCCESS) {
    throw new Error("Withdrawal already completed");
  }

  withdrawal.status = status;
  await withdrawal.save();

  // Refund balance if withdrawal failed
  if (
    status === WITHDRAWAL_STATUS.FAILED ||
    status === WITHDRAWAL_STATUS.REJECTED ||
    status === WITHDRAWAL_STATUS.CANCELLED
  ) {
    await User.findByIdAndUpdate(withdrawal.user, {
      $inc: {
        withdrawableBalance: withdrawal.amount,
      },
    });
  }

  return withdrawal;
}
