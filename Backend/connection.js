
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routes/admin/ProductRoutes.js";
import userRoutes from "./routes/admin/user.js";
import orderRoutes from "./routes/admin/orderRoutes.js";
import deliveryRoutes from "./routes/deliveryRider/deliveryRoutes.js";
import contactRoutes from "./routes/customer/contactRoutes.js";
import checkoutRoutes from "./routes/customer/checkoutRoutes.js";
import reviewRoutes from "./routes/customer/reviewRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
// e ProductRoutes.js ki routes ko Express app ke saath register karti hai.
app.use("/", productRoutes);
app.use("/", userRoutes);
app.use("/", orderRoutes);
app.use("/", deliveryRoutes);
app.use("/", contactRoutes);
app.use("/", checkoutRoutes);
app.use("/", reviewRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
  });

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error.message);
  });

export default app;
