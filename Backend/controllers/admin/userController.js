
import User from "../../models/admin/user.js";
import bcrypt from "bcryptjs";
import { signAccessToken } from "../../utils/tokens.js";
// ADMIN SIGNUP
export const adminSignupController = async (req, res) => {
  const {
    fullName,
    email,
    phone,
    password
  } = req.body;

  try {
    const existingAdmin = await User.findOne({ email, role: "admin" });

    if (existingAdmin) {
      return res.status(409).json({ message: "An admin with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newAdmin = new User({
      fullName,
      email,
      phone,
      password: passwordHash,
      role: "admin"
    });

    await newAdmin.save();
    return res.status(201).json({ message: "Admin added successfully" });
  } catch (error) {
    return res.status(500).send("Error adding admin: " + error);
  }
};


// ADMIN LOGIN
export const adminLoginController = async (req, res) => {
  const {
    email,
    password
  } = req.body;

  try {
    const admin = await User.findOne({ email, role: "admin" });

    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const accessToken = signAccessToken({ _id: admin._id, role: "admin" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// CUSTOMER SIGNUP
export const customerSignupController = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    await User.create({ fullName, email, phone, password: passwordHash, role: "customer" });
    return res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    return res.status(500).send("Error adding customer: " + error);
  }
};

// CUSTOMER LOGIN
export const customerLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const customer = await User.findOne({ email, role: "customer" });

    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const accessToken = signAccessToken({ _id: customer._id, role: "customer" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// DELIVERY RIDER LOGIN
export const riderLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const rider = await User.findOne({ email, role: "rider" });

    if (!rider || !(await bcrypt.compare(password, rider.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const accessToken = signAccessToken({ _id: rider._id, role: "rider" });
    return res.status(200).json({ message: "Login successful", accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
