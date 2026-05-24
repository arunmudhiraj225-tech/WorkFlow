import { ApiError } from "../utils/ApiError.js";
import { signToken } from "../utils/jwt.js";
import { User } from "../models/User.js";

export async function registerUser({ name, email, password }) {
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new ApiError(409, "An account already exists for this email.", "EMAIL_ALREADY_EXISTS");
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password
  });

  return buildAuthPayload(user);
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.", "INVALID_CREDENTIALS");
  }

  user.lastLoginAt = new Date();
  await user.save();

  return buildAuthPayload(user);
}

export async function getUserProfile(userId) {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.", "USER_NOT_FOUND");
  }

  return user.toSafeJSON();
}

function buildAuthPayload(user) {
  return {
    token: signToken(user),
    user: user.toSafeJSON()
  };
}
