const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authmiddleware");
const { admin } = require("../middleware/adminMiddleware");
const {
  registerUser,
  loginUser,
  getUsers,
} = require("../controller/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", protect, admin, getUsers);
module.exports = router;
