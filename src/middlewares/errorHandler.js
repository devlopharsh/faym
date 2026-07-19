import sendResponse from "../utils/sendResponse.js";

const errorHandler = (err, req, res, next) => {
  return sendResponse(
    res,
    err.statusCode || 500,
    false,
    err.message || "Internal Server Error",
    null,
  );
};

export default errorHandler;
