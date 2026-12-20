
// Import the User model for database operations.
import User from "../../models/admin/user.js";
// Import bcrypt for password hashing and checking.
import bcrypt from "bcryptjs";
// Import the JWT creator for successful logins.
import { signAccessToken } from "../../utils/tokens.js";
// Handle admin account creation.
//router sy yaha controler mein controll pas hota hai 
export const adminSignupController = async (req, res) => {
  // Read account fields sent by the admin form.
  const {
    fullName,
    email,
    phone,
    password
  } = req.body;

  try {
    // Look for another admin with the same email.
    const existingAdmin = await User.findOne({ email, role: "admin" });

    if (existingAdmin) {
      // Stop and tell the caller that this email is already used.
      return res.status(409).json({ message: "An admin with this email already exists" });
    }

    // Hash the password before it is saved.
    const passwordHash = await bcrypt.hash(password, 10);

    // Build a new admin document with a trusted admin role.
    const newAdmin = new User({
      fullName,
      email,
      phone,
      password: passwordHash,
      role: "admin"
    });

    // Save the new admin, then continue to the success response.
    await newAdmin.save();
    return res.status(201).json({ message: "Admin added successfully" });
  } catch (error) {
    // Send a server error when the database operation fails.
    return res.status(500).send("Error adding admin: " + error);
  }
};

// Create a rider account from an admin-only request.
export const riderSignupController = async (req, res) => {
  // Read the rider details from the request body.
  try {
    const { fullName, email, phone, password } = req.body;
    // Check that no existing account already uses this email.
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "A user with this email already exists" });
    }

    // Hash the rider password before saving it.
    const passwordHash = await bcrypt.hash(password, 10);
    // Save the account with the rider role chosen by the backend.
    await User.create({ fullName, email, phone, password: passwordHash, role: "rider" });

    return res.status(201).json({ message: "Rider added successfully" });
  } catch (error) {
    return res.status(500).send("Error adding rider: " + error);
  }
};

export const getRidersController = async (req, res) => {
  try {
    const riders = await User.find({ role: "rider" }).select("fullName email phone");
    return res.status(200).json(riders);
  } catch (error) {
    return res.status(500).send("Error getting riders: " + error);
  }
};


// Log in an admin account.
export const adminLoginController = async (req, res) => {
  // Read the submitted login fields.
  const {
    email,
    password
  } = req.body;

  try {
    // Find only an account whose email and role are admin.
    const admin = await User.findOne({ email, role: "admin" });

    // Compare the submitted password with the stored hash.
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Create a token after the password is correct. 
    // token.js mein controll jaye ga token create hogato
    const accessToken = signAccessToken({ _id: admin._id, role: "admin" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// Create a normal customer account.
export const customerSignupController = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    // Hash the new customer's password.
    const passwordHash = await bcrypt.hash(password, 10);

    await User.create({ fullName, email, phone, password: passwordHash, role: "customer" });
    return res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    return res.status(500).send("Error adding customer: " + error);
  }
};

// Log in a customer account.
export const customerLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Find only a customer account with this email.
    const customer = await User.findOne({ email, role: "customer" });

    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Create a customer token after the password is correct.
    const accessToken = signAccessToken({ _id: customer._id, role: "customer" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// Log in a rider account.
export const riderLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Find only a rider account with this email.
    const rider = await User.findOne({ email, role: "rider" });

    if (!rider || !(await bcrypt.compare(password, rider.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Create a rider token after the password is correct.
    const accessToken = signAccessToken({ _id: rider._id, role: "rider" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
