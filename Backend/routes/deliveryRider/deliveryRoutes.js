
import express from "express";

import {
  addDelivery,
  getDeliveries,
  getDeliveryById,
  updateDelivery,
  deleteDelivery
} from "../../controllers/deliveryRider/deliveryController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/DeliveryAssignment", authenticate, authorize("admin"), addDelivery);

router.get("/Deliveries", authenticate, authorize("admin", "rider"), getDeliveries);

router.get("/Deliveries/:id", authenticate, authorize("admin", "rider"), getDeliveryById);

router.put("/DeliveryStatus/:id", authenticate, authorize("rider"), updateDelivery);

router.delete("/Deliveries/:id", authenticate, authorize("admin"), deleteDelivery);

export default router;
