const { Store, Rating, User } = require("../models");

const getOwnerDashboard = async (req, res) => {
  try {

    const ownerId = req.user.id;

    const store = await Store.findOne({
      where: { ownerId },
    });

    if (!store) {
      return res.status(404).json({
        message: "No store assigned",
      });
    }

    const ratings = await Rating.findAll({
      where: {
        storeId: store.id,
      },
      include: [
        {
          model: User,
          attributes: ["name", "email"],
        },
      ],
    });

    let averageRating = 0;

    if (ratings.length > 0) {
      const total = ratings.reduce(
        (sum, item) => sum + item.rating,
        0
      );

      averageRating = total / ratings.length;
    }

    res.status(200).json({
      store: store.name,
      averageRating,
      ratings,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getOwnerDashboard,
};