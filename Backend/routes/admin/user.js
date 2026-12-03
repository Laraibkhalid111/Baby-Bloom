
import express from "express";

import {
  adminSignupController,
  adminLoginController,
  customerSignupController,
  customerLoginController,
  riderLoginController
} from "../../controllers/admin/userController.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/AdminSignup", authenticate, authorize("admin"), adminSignupController);

router.post("/AdminLogin", adminLoginController);

router.post("/Signup", customerSignupController);

router.post("/Login", customerLoginController);

router.post("/RiderLogin", riderLoginController);

export default router;
