import Sale from "../models/Sale.js";
import Payout from "../models/Payout.js";
import User from "../models/User.js";

import { PAYOUT_STATUS, PAYOUT_TYPE, SALE_STATUS } from "../constants/enums.js";

export async function processAdvancePayouts() {
  const pendingSales = await Sale.find({
    status: SALE_STATUS.PENDING,
    advancePaid: false,
  });

  let processedCount = 0;

  for (const sale of pendingSales) {
    const advanceAmount = sale.earning * 0.1;

    await Payout.create({
      user: sale.user,
      sale: sale._id,
      amount: advanceAmount,
      type: PAYOUT_TYPE.ADVANCE,
      status: PAYOUT_STATUS.SUCCESS,
    });

    await User.findByIdAndUpdate(sale.user, {
      $inc: {
        withdrawableBalance: advanceAmount,
      },
    });

    sale.advancePaid = true;
    sale.advanceAmount = advanceAmount;

    await sale.save();

    processedCount++;
  }

  return {
    success: true,
    processedCount,
  };
}
