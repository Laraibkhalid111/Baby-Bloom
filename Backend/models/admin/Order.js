
// Import Mongoose to define the order collection structure.
import mongoose from "mongoose";

// Define the fields saved for each customer order.
const orderSchema = new mongoose.Schema({
  // Save the customer ID from the verified JWT.
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  // Save the customer information used for delivery.
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  area: { type: String, required: true },
  deliveryInstructions: { type: String },

  // Save each purchased product and its quantity.
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String },
    quantity: { type: Number },
    price: { type: Number }
  }],

  // Save the total price and payment information.
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, default: "pending" },
  orderStatus: { type: String, default: "pending" },
  // Save the rider assigned by an admin.
  riderId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create the Order model used by checkout and order controllers.
const Order = mongoose.model("Order", orderSchema);

// Send the Order model to files that import it.
export default Order;
