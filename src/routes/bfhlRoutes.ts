import { Router, Request, Response } from "express";
import { handleBFHL } from "../controllers/bfhlController.js";
import { getHealth } from "../controllers/healthController.js";

const router = Router();

router.post("/bfhl", handleBFHL);
router.get("/health", getHealth);
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    is_success: true,
    message: "BFHL API is running",
    endpoints: {
      health: "GET /health",
      bfhl: "POST /bfhl",
    },
  });
});

export default router;
