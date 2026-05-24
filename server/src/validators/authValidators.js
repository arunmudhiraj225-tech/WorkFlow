import { body } from "express-validator";

export const registerValidator = [
  body("name").trim().isLength({ min: 2, max: 120 }).withMessage("Name is required."),
  body("email").isEmail().normalizeEmail().withMessage("A valid email is required."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long.")
];

export const loginValidator = [
  body("email").isEmail().normalizeEmail().withMessage("A valid email is required."),
  body("password").notEmpty().withMessage("Password is required.")
];
