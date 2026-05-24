import { body, param, query } from "express-validator";

const statuses = ["draft", "active", "paused", "archived"];
const nodeTypes = ["trigger", "action", "ai", "logic"];

export const listWorkflowsValidator = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer."),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100."),
  query("status").optional().isIn(statuses).withMessage("Invalid workflow status."),
  query("search").optional().trim().isLength({ max: 120 }).withMessage("Search is too long.")
];

export const workflowIdValidator = [
  param("id").isMongoId().withMessage("A valid workflow id is required.")
];

export const createWorkflowValidator = [
  body("name").trim().isLength({ min: 2, max: 160 }).withMessage("Workflow name is required."),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description is too long."),
  body("status").optional().isIn(statuses).withMessage("Invalid workflow status."),
  body("nodes").optional().isArray().withMessage("Nodes must be an array."),
  body("nodes.*.id").optional().isString().notEmpty().withMessage("Node id is required."),
  body("nodes.*.data.label").optional().isString().notEmpty().withMessage("Node label is required."),
  body("nodes.*.data.nodeType").optional().isIn(nodeTypes).withMessage("Invalid node type."),
  body("edges").optional().isArray().withMessage("Edges must be an array."),
  body("edges.*.source").optional().isString().notEmpty().withMessage("Edge source is required."),
  body("edges.*.target").optional().isString().notEmpty().withMessage("Edge target is required."),
  body("tags").optional().isArray().withMessage("Tags must be an array.")
];

export const updateWorkflowValidator = [
  ...workflowIdValidator,
  body("name").optional().trim().isLength({ min: 2, max: 160 }).withMessage("Workflow name is required."),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description is too long."),
  body("status").optional().isIn(statuses).withMessage("Invalid workflow status."),
  body("nodes").optional().isArray().withMessage("Nodes must be an array."),
  body("edges").optional().isArray().withMessage("Edges must be an array."),
  body("tags").optional().isArray().withMessage("Tags must be an array.")
];
