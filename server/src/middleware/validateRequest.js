import { validationResult } from "express-validator";
import { ApiError } from "../utils/ApiError.js";

export function validateRequest(req, _res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) return next();

  return next(
    new ApiError(400, "Request validation failed.", "VALIDATION_ERROR", result.array())
  );
}
