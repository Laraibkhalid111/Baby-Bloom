
import Order from "../../models/admin/Order.js";

// CUSTOMER CHECKOUT
export const checkoutController = (req, res) => {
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

  const newOrder = new Order({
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

  newOrder.save()
    .then(() => res.status(201).json({ message: "Purchase successful" }))
    .catch((error) =>
      res.status(500).send("Error placing order: " + error)
    );
};
