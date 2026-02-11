const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = require("../app");

exports.register = async (req, res) => {
  // 1. Get user data from request body
  const { name, email, password } = req.body;

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // 3. Create user in DB
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  // 4. Generate token
  const token = jwt.sign(
    {
      id: newUser.id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.status(201).json({
    status: "success",
    message: "User registered successfully",
    token,
    user: newUser,
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Check input
  if (!email || !password) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide email and password",
    });
  }

  // Find user
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({
      status: "fail",
      message: "No user found with this email",
    });
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      status: "fail",
      message: "Wrong password",
    });
  }

  // Token
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.status(200).json({
    status: "success",
    message: "Login successful",
    token,
  });
};
