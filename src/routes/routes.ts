import { Router } from "express";
import { recordUsage, getCurrentUsage, getBillingSummary } from "../controllers/userControllers";

const router = Router();

router.post("/usage", recordUsage);
router.get("/users/:id/current-usage", getCurrentUsage);
router.get("/users/:id/billing-summary", getBillingSummary);

export default router;