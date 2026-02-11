const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.protect = async (req, res, next) => {
  console.log("HEADER RECEIVED:", req.headers.authorization);
  let token;

  // 1. Get token from header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // 2. Token missing
  if (!token) {
    return res.status(401).json({
      status: "fail",
      message: "You are not logged in !",
    });
  }

  // 3. Verify token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // 4. Find user
  const user = await User.findById(decoded.id);
  req.user = user;
  next();
};
