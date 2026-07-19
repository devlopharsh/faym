import Sale from "../models/Sale.js";
import Payout from "../models/Payout.js";
import User from "../models/User.js";

import {
  SALE_STATUS,
  PAYOUT_STATUS,
  PAYOUT_TYPE,
} from "../constants/enums.js";

export async function reconcileSale(saleId, newStatus) {
  const sale = await Sale.findById(saleId);

  if (!sale) {
    throw new Error("Sale not found");
  }

  if (sale.status !== SALE_STATUS.PENDING) {
    throw new Error("Sale already reconciled");
  }

  if (
    newStatus !== SALE_STATUS.APPROVED &&
    newStatus !== SALE_STATUS.REJECTED
  ) {
    throw new Error("Invalid status");
  }

  sale.status = newStatus;

  if (newStatus === SALE_STATUS.APPROVED) {
    const finalAmount = sale.earning - sale.advanceAmount;

    await Payout.create({
      user: sale.user,
      sale: sale._id,
      amount: finalAmount,
      type: PAYOUT_TYPE.FINAL,
      status: PAYOUT_STATUS.SUCCESS,
    });

    await User.findByIdAndUpdate(sale.user, {
      $inc: {
        withdrawableBalance: finalAmount,
      },
    });
  }

  if (newStatus === SALE_STATUS.REJECTED) {
    if (sale.advanceAmount > 0) {
      await Payout.create({
        user: sale.user,
        sale: sale._id,
        amount: -sale.advanceAmount,
        type: PAYOUT_TYPE.ADJUSTMENT,
        status: PAYOUT_STATUS.SUCCESS,
      });

      await User.findByIdAndUpdate(sale.user, {
        $inc: {
          withdrawableBalance: -sale.advanceAmount,
        },
      });
    }
  }

  await sale.save();

  return sale;
}