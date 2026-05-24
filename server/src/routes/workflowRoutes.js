import { Router } from "express";
import {
  create,
  dashboard,
  destroy,
  duplicate,
  index,
  show,
  update
} from "../controllers/workflowController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createWorkflowValidator,
  listWorkflowsValidator,
  updateWorkflowValidator,
  workflowIdValidator
} from "../validators/workflowValidators.js";

const router = Router();

router.use(requireAuth);

router.get("/dashboard", asyncHandler(dashboard));
router.get("/", listWorkflowsValidator, validateRequest, asyncHandler(index));
router.post("/", createWorkflowValidator, validateRequest, asyncHandler(create));
router.get("/:id", workflowIdValidator, validateRequest, asyncHandler(show));
router.put("/:id", updateWorkflowValidator, validateRequest, asyncHandler(update));
router.post("/:id/duplicate", workflowIdValidator, validateRequest, asyncHandler(duplicate));
router.delete("/:id", workflowIdValidator, validateRequest, asyncHandler(destroy));

export default router;
