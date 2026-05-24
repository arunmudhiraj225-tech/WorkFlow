import { isProduction } from "../config/env.js";

export function notFound(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  error.code = "NOT_FOUND";
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    message: error.message || "Internal server error.",
    code: error.code || "INTERNAL_SERVER_ERROR",
    details: error.details || null,
    stack: isProduction ? undefined : error.stack
  });
}
