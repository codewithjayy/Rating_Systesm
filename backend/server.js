require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/authMiddleware");
const authorize = require("./middleware/roleMiddleware");



require("./models");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
const adminRoutes =
  require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);


//for create store route
const storeRoutes =
require("./routes/storeRoutes");

app.use("/api/stores", storeRoutes);

//rating router 
const ratingRoutes =
require("./routes/ratingRoutes");

app.use("/api/ratings", ratingRoutes);

//owner
const ownerRoutes =
require("./routes/ownerRoutes");

app.use("/api/owner", ownerRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.get(
  "/profile",
  verifyToken,
  (req, res) => {

    res.json({
      message: "Protected Route",
      user: req.user,
    });

  });

  app.get(
  "/admin",
  verifyToken,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  }
);

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Tables Created Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });