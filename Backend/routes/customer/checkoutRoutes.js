
// Import Express to create the checkout route.
import express from "express";

// Import the checkout controller that saves the order.
import {
  checkoutController
} from "../../controllers/customer/checkoutController.js";
// Import middleware that checks login and customer role.
import { authenticate, authorize } from "../../middleware/auth.js";

// Create the checkout router.
const router = express.Router();

// Check the token and role before sending control to checkoutController.
router.post("/Checkout", authenticate, authorize("customer"), checkoutController);

// Export this router so connection.js can mount it.
export default router;
