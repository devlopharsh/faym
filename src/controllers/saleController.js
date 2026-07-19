import Sale from "../models/Sale.js";
import { reconcileSale } from "../services/reconciliationService.js";

export const createSale = async (req, res) => {
  try {
    const { user, brand, earning } = req.body;

    if (!user || !brand || !earning) {
      return res.status(400).json({
        success: false,
        message: "user, brand and earning are required",
      });
    }

    const sale = await Sale.create({
      user,
      brand,
      earning,
    });

    res.status(201).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const reconcileSaleController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const sale = await reconcileSale(id, status);

    res.status(200).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
