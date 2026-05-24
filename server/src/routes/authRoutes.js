import { Router } from "express";
import { login, me, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { authRateLimiter } from "../middleware/rateLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { loginValidator, registerValidator } from "../validators/authValidators.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/register", authRateLimiter, registerValidator, validateRequest, asyncHandler(register));
router.post("/login", authRateLimiter, loginValidator, validateRequest, asyncHandler(login));
router.get("/me", requireAuth, asyncHandler(me));

export default router;
