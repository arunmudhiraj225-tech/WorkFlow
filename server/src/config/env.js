import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  clientUrls: (process.env.CLIENT_URLS || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "dev-only-agentflow-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  credentialEncryptionKey: process.env.CREDENTIAL_ENCRYPTION_KEY || ""
};

export const isProduction = env.nodeEnv === "production";
