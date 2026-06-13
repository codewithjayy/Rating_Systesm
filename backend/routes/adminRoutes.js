const express = require("express");

const router = express.Router();

const verifyToken =
  require("../middleware/authMiddleware");

const authorize =
  require("../middleware/roleMiddleware");

const {
  createUser,
  createStore,
  getDashboard,
  getUsers,
  getUserById,
  getStores,
   getRatings,
} = require("../controllers/adminController");

router.post(
  "/users",
  verifyToken,
  authorize("ADMIN"),
  createUser
);
router.post(
  "/stores",
  verifyToken,
  authorize("ADMIN"),
  createStore
);

router.get(
  "/dashboard",
  verifyToken,
  authorize("ADMIN"),
  getDashboard
);

//admin
router.get(
  "/users",
  verifyToken,
  authorize("ADMIN"),
  getUsers
);

router.get(
  "/users/:id",
  verifyToken,
  authorize("ADMIN"),
  getUserById
);
router.get(
  "/stores",
  verifyToken,
  authorize("ADMIN"),
  getStores
);

router.get(
  "/ratings",
  verifyToken,
  authorize("ADMIN"),
  getRatings
);
module.exports = router;