
// Import Express to create user and login routes.
import express from "express";

// Import account and login controllers.
import {
  adminSignupController,
  adminLoginController,
  customerSignupController,
  customerLoginController,
  riderLoginController,
  riderSignupController,
  getRidersController
} from "../../controllers/admin/userController.js";
// Import middleware used to protect admin-only routes.
import { authenticate, authorize } from "../../middleware/auth.js";

// Create the router for these endpoints.
const router = express.Router();

// Check for an admin token before allowing admin creation.
router.post("/AdminSignup", authenticate, authorize("admin"), adminSignupController);

// Check for an admin token before allowing rider creation.
router.post("/RiderSignup", authenticate, authorize("admin"), riderSignupController);

// Only an admin may read the registered rider list.
router.get("/Riders", authenticate, authorize("admin"), getRidersController);

// Keep admin login public so an admin can receive a token.
// router.post , POst request recieve krta hai , 
// adminLoginController , controller function call krta hai 
router.post("/AdminLogin", adminLoginController);

// Keep customer signup public; its controller always assigns customer role.
router.post("/Signup", customerSignupController);

// Keep customer login public.
router.post("/Login", customerLoginController);

// Keep rider login public so riders can receive a token.
router.post("/RiderLogin", riderLoginController);

// Export the router for connection.js.
export default router;
