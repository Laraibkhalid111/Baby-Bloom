
import express from "express";

import {
  adminSignupController,
  adminLoginController,
  customerSignupController,
  customerLoginController,
  riderLoginController
} from "../../controllers/admin/userController.js";

const router = express.Router();

router.post("/AdminSignup", adminSignupController);

router.post("/AdminLogin", adminLoginController);

router.post("/Signup", customerSignupController);

router.post("/Login", customerLoginController);

router.post("/RiderLogin", riderLoginController);

export default router;
