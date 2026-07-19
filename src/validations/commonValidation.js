export const validateRequiredFields = (fields) => {
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null || value === "") {
      throw new Error(`${key} is required`);
    }
  }
};

export const validatePositiveNumber = (value, fieldName = "Value") => {
  if (typeof value !== "number" || value <= 0) {
    throw new Error(`${fieldName} must be greater than 0`);
  }
};
