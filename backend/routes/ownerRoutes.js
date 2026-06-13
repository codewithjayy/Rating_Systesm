const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

const { getOwnerDashboard } = require("../controllers/ownerController");

router.get("/dashboard", verifyToken, authorize("OWNER"), getOwnerDashboard);

module.exports = router;
