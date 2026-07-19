import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import sendResponse from "../utils/sendResponse.js";
import { validateRequiredFields } from "../validations/commonValidation.js";

export const createUser = asyncHandler(async (req, res) => {
  const { username } = req.body;

  validateRequiredFields({ username });

  const user = await User.create({
    username,
  });

  return sendResponse(res, 201, true, "User created successfully", user);
});
