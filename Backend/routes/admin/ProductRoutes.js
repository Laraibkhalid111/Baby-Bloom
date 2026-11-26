
import express from "express";

import {
  productController,
  editProductController,
  deleteProductController,
   viewProductController
} from "../../controllers/admin/productController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/AddProduct", authenticate, authorize("admin"), productController);

router.post("/edit", authenticate, authorize("admin"), editProductController);

router.delete("/", authenticate, authorize("admin"), deleteProductController);

router.get("/Products", viewProductController);

export default router;
