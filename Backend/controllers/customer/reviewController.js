import Review from "../../models/customer/Review.js";

export const addReview = async (req, res) => {
  try {
    const { productName, rating, feedback } = req.body;
    await Review.create({
      customerId: req.user.id,
      productName,
      rating: Number(rating),
      feedback
    });
    return res.status(201).json({ message: "Review submitted successfully" });
  } catch (error) {
    return res.status(500).send("Error adding review: " + error);
  }
};
