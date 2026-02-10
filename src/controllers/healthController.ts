import { Request, Response } from "express";
import { ApiResponse } from "../utils/ApiResponse.js";
import dotenv from "dotenv";
dotenv.config();

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || "failed to get email from .env";

export const getHealth = (req: Request, res: Response): void => {
  try {
    const response = new ApiResponse(true, OFFICIAL_EMAIL);
    res.status(200).json(response);
  } catch (error: any) {
    console.error("Health Check Error:", error);
    res.status(500).json(
      ApiResponse.error(
        "HEALTH_CHECK_FAILED",
        error?.message || "Health check failed"
      )
    );
  }
};
