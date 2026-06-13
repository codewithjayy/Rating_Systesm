const { Op } = require("sequelize");
const { Store } = require("../models");

const getStores = async (req, res) => {
  try {

    const { search } = req.query;

    let condition = {};

    if (search) {

      condition = {
        [Op.or]: [
          {
            name: {
              [Op.like]: `%${search}%`,
            },
          },
          {
            address: {
              [Op.like]: `%${search}%`,
            },
          },
        ],
      };
    }

    const stores =
      await Store.findAll({
        where: condition,
      });

    res.json(stores);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getStores,
};