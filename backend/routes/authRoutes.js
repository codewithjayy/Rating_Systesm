const express = require("express");

const router = express.Router();

const {
  register,
  login,
  changePassword,
} = require("../controllers/authController");

const verifyToken = require("../middleware/authMiddleware");

const { registerValidation } = require("../middleware/validationMiddleware");

router.put("/change-password", verifyToken, changePassword);

router.post("/register", registerValidation, register);

router.post("/login", login);

module.exports = router;
