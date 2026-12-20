
// Import the existing Order model used to save purchases.
import Order from "../../models/admin/Order.js";

// Create an order for the logged-in customer.
export const checkoutController = (req, res) => {
  // Read the purchase and delivery fields from the request.
  const {
    fullName,
    email,
    phone,
    address,
    city,
    area,
    paymentMethod,
    deliveryInstructions,
    items,
    totalAmount
  } = req.body;

  // Build the order document.
  const newOrder = new Order({
    // Use the customer ID added by auth middleware, not a frontend ID.
    customerId: req.user.id,
    fullName: fullName,
    email: email,
    phone: phone,
    address: address,
    city: city,
    area: area,
    paymentMethod: paymentMethod,
    deliveryInstructions: deliveryInstructions,
    items: items || [],
    totalAmount: totalAmount || 0
  });

  // Save the order; control moves to success or error afterward.
  newOrder.save()
    .then(() => res.status(201).json({ message: "Purchase successful" }))
    .catch((error) =>
      res.status(500).send("Error placing order: " + error)
    );
};
