const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const { getStores } = require("../controllers/storeController");

console.log(getStores);
router.get("/", verifyToken, getStores);

module.exports = router;
