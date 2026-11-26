
import express from "express";

import {
  checkoutController
} from "../../controllers/customer/checkoutController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/Checkout", authenticate, authorize("customer"), checkoutController);

export default router;
