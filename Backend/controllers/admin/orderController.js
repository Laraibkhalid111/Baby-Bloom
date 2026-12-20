
// Import the existing Order model for all order database work.
import Order from "../../models/admin/Order.js";

// Return customer orders, rider orders, or all admin orders.
export const getOrdersController = (req, res) => {
  // Choose the database filter from the trusted role in the JWT.
  const query = req.user.role === "customer"
    ? { customerId: req.user.id }
    : req.user.role === "rider"
      ? { riderId: req.user.id }
      : {};

  // Find matching orders, then send them to the frontend.
  Order.find(query)
    .then((orders) => res.status(200).json(orders))
    .catch((error) => res.status(500).send("Error getting orders: " + error));
};

// Update an order by an admin or its assigned rider.
export const updateOrderController = (req, res) => {
  // Read the order ID, status, and optional rider ID from the request.
  const {
    orderId,
    orderStatus,
    riderId
  } = req.body;

  // Find the requested order before changing it.
  Order.findOne({ _id: orderId })
    .then((order) => {
      if (!order) {
        return res.status(404).send("Order not found");
      }

      // Riders may update only their own assigned order.
      if (req.user.role === "rider") {
        if (!order.riderId || String(order.riderId) !== req.user.id) {
          return res.status(403).send("Access denied");
        }

        // Save the new delivery status for that rider's order.
        order.orderStatus = orderStatus;
      } else {
        // Admins may update status and assign a rider.
        order.orderStatus = orderStatus;
        order.riderId = riderId;
      }

      // Save the changes, then return success to the frontend.
      order.save()
        .then(() => res.status(200).json({ message: "Order updated successfully" }))
        .catch((error) =>
          res.status(500).send("Error updating order: " + error)
        );
    })
    .catch((error) =>
      res.status(500).send("Error finding order: " + error)
    );
};


// Delete an order when an admin requests it.
export const deleteOrderController = (req, res) => {
  // Read the order ID from the URL.
  const { orderId } = req.params;

  // Find the order before checking whether deletion is allowed.
  Order.findOne({ _id: orderId })
    .then((order) => {
      if (!order) {
        return res.status(404).send("Order not found");
      }

      if (order.orderStatus !== "pending" && order.orderStatus !== "cancelled") {
        return res.status(400).send("Only pending or cancelled orders can be deleted");
      }

      Order.findOneAndDelete({ _id: order._id })
        .then(() => res.status(200).send("Order deleted successfully"))
        .catch((error) =>
          res.status(500).send("Error deleting order: " + error)
        );
    })
    .catch((error) =>
      res.status(500).send("Error finding order: " + error)
    );
};
