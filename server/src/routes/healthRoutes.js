import { Router } from "express";
import mongoose from "mongoose";
import { env } from "../config/env.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "agentflow-ai-api",
    uptime: process.uptime(),
    environment: env.nodeEnv,
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

export default router;
