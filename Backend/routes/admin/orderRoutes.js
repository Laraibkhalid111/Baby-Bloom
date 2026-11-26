
import express from "express";

import {
  updateOrderController,
  deleteOrderController
} from "../../controllers/admin/orderController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.put("/Orders", authenticate, authorize("admin"), updateOrderController);

router.delete("/Orders/:orderId", authenticate, authorize("admin"), deleteOrderController);

export default router;
