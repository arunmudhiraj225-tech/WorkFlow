import { ApiError } from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new ApiError(401, "Authentication required.", "AUTH_REQUIRED"));
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      id: payload.sub,
      role: payload.role
    };
    return next();
  } catch (_error) {
    return next(new ApiError(401, "Session expired or invalid.", "INVALID_TOKEN"));
  }
}
