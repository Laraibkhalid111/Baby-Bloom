
// Import Mongoose to define the User collection structure.
import mongoose from "mongoose";

// Define the fields saved for every user.
const userSchema = new mongoose.Schema({
  // Store the user's name.
  fullName: { type: String, required: true },
  // Store the user's email.
  email: { type: String, required: true },
  // Store the user's phone number.
  phone: { type: String, required: true },
  // Store the hashed password.
  password: { type: String, required: true },
  // Limit users to the three application roles.
  role: {
    type: String,
    enum: ["customer", "admin", "rider"],
    default: "customer"
  }
});

// Create the User model used by controllers to read and save users.
const User = mongoose.model("User", userSchema);

// Send the User model to files that import it.
export default User;
