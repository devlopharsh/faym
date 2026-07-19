import mongoose from "mongoose";
import { PAYOUT_STATUS, PAYOUT_TYPE } from "../constants/enums.js";

const payoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    sale: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sale",
      default: null,
    },

    amount: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: Object.values(PAYOUT_TYPE),
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(PAYOUT_STATUS),
      default: PAYOUT_STATUS.PENDING,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Payout", payoutSchema);
