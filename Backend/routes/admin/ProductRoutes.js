
import express from "express";

import {
  productController,
  editProductController,
  deleteProductController,
   viewProductController
} from "../../controllers/admin/productController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();
//1. authenticate — token check karo.
//2. authorize("admin") — check karo ke user admin hai.
//3. productController — agar dono checks pass ho jayein toh product add karne wala code chalao.
//Ab hum authenticate ke andar jayenge.
router.post("/AddProduct", authenticate, authorize("admin"), productController);

router.post("/edit", authenticate, authorize("admin"), editProductController);

router.delete("/", authenticate, authorize("admin"), deleteProductController);

router.get("/Products", viewProductController);

export default router;
