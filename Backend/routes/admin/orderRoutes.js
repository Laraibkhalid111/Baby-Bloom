
// Import Express to create order routes.
import express from "express";

// Import the controller functions used by these routes.
import {
  updateOrderController,
  deleteOrderController,
  getOrdersController
} from "../../controllers/admin/orderController.js";
// Import authentication and role checks.
import { authenticate, authorize } from "../../middleware/auth.js";

// Create a router that the main server mounts at /.
const router = express.Router();

// Allow admins, customers, and riders to fetch only what the controller permits.
router.get("/Orders", authenticate, authorize("admin", "customer", "rider"), getOrdersController);

// Allow admins and riders to update orders; the controller checks ownership.
router.put("/Orders", authenticate, authorize("admin", "rider"), updateOrderController);

// Allow only admins to delete orders.
router.delete("/Orders/:orderId", authenticate, authorize("admin"), deleteOrderController);

// Send these routes back to connection.js for mounting.
export default router;
