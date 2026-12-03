import express from "express";
import { addReview } from "../../controllers/customer/reviewController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/Review", authenticate, authorize("customer"), addReview);

export default router;
