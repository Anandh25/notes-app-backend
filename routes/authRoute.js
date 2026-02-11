const express = require("express");
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

//Register Route
router.post("/register", authController.register);

//Login Route
router.post("/login", authController.login);

router.get("/me", protect, (req, res) => {
  res.json({
    status: "success",
    user: req.user,
  });
});
module.exports = router;
