const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const { submitRating } = require("../controllers/ratingController");

router.post("/", verifyToken, submitRating);

module.exports = router;
