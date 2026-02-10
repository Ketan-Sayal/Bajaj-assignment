import { Request, Response } from "express";
import { ApiResponse } from "../utils/ApiResponse.js";
import {
  generateFibonacci,
  filterPrimes,
  calculateLCM,
  calculateHCF,
} from "../utils/mathematics.js";
import { validateBFHLRequest } from "../utils/validators.js";
import { getAIResponse } from "../utils/aiService.js";
import dotenv from "dotenv";
dotenv.config();

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || "demo@chitkara.edu.in";

export const handleBFHL = async (req: Request, res: Response): Promise<void> => {
  try {
    const validation = validateBFHLRequest(req.body);
    if (!validation.valid) {
      res.status(400).json(
        ApiResponse.error(
          "INVALID_REQUEST",
          validation.error || "Invalid request format"
        )
      );
      return;
    }

    const { fibonacci, prime, lcm, hcf, AI } = req.body;

    if (fibonacci !== undefined) {
      const result = generateFibonacci(fibonacci);
      res.status(200).json(ApiResponse.success(result, OFFICIAL_EMAIL));
      return;
    }

    if (prime !== undefined) {
      const result = filterPrimes(prime);
      res.status(200).json(ApiResponse.success(result, OFFICIAL_EMAIL));
      return;
    }

    if (lcm !== undefined) {
      const result = calculateLCM(lcm);
      res.status(200).json(ApiResponse.success(result, OFFICIAL_EMAIL));
      return;
    }

    if (hcf !== undefined) {
      const result = calculateHCF(hcf);
      res.status(200).json(ApiResponse.success(result, OFFICIAL_EMAIL));
      return;
    }

    if (AI !== undefined) {
      const result = await getAIResponse(AI);
      res.status(200).json(ApiResponse.success(result, OFFICIAL_EMAIL));
      return;
    }

    res.status(400).json(
      ApiResponse.error(
        "INVALID_REQUEST",
        "No valid operation provided"
      )
    );
  } catch (error: any) {
    console.error("BFHL Controller Error:", error);
    res.status(500).json(
      ApiResponse.error(
        "INTERNAL_ERROR",
        error?.message || "An unexpected error occurred"
      )
    );
  }
};
