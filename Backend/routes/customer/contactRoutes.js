
import express from "express";

import {
  addContact,
  getContacts,
  getContactById,
  deleteContact
} from "../../controllers/customer/contactController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/Contact", addContact);

router.get("/Contact", authenticate, authorize("admin"), getContacts);

router.get("/Contact/:id", authenticate, authorize("admin"), getContactById);

router.delete("/Contact/:id", authenticate, authorize("admin"), deleteContact);

export default router;
