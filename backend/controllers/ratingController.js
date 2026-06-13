const { Rating, Store } = require("../models");

const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    const userId = req.user.id;

    const store = await Store.findByPk(storeId);

    if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const existingRating =
      await Rating.findOne({
        where: {
          userId,
          storeId,
        },
      });

    if (existingRating) {

      existingRating.rating = rating;

      await existingRating.save();

      return res.json({
        message: "Rating Updated",
      });
    }

    await Rating.create({
      userId,
      storeId,
      rating,
    });

    res.status(201).json({
      message: "Rating Submitted",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  submitRating,
};