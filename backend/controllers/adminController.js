const bcrypt = require("bcryptjs");
const { User, Store, Rating  } = require("../models");
const { Op } = require("sequelize");

const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      address,
      role,
    } = req.body;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role,
    });

    res.status(201).json({
      message: "User Created Successfully",
      user,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const createStore = async (req, res) => {
  try {
    const {
      name,
      email,
      address,
      ownerId,
    } = req.body;

    const owner = await User.findByPk(ownerId);

    if (!owner) {
      return res.status(404).json({
        message: "Owner not found",
      });
    }

    if (owner.role !== "OWNER") {
      return res.status(400).json({
        message: "User is not a Store Owner",
      });
    }

    const store = await Store.create({
      name,
      email,
      address,
      ownerId,
    });

    res.status(201).json({
      message: "Store Created Successfully",
      store,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


const getDashboard = async (req, res) => {
  try {

    const totalUsers = await User.count();

    const totalStores = await Store.count();

    const totalRatings = await Rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


//admin user
const getUsers = async (req, res) => {
  try {

    const { search, role } = req.query;

    let condition = {};

    if (search) {

      condition[Op.or] = [
        {
          name: {
            [Op.like]: `%${search}%`,
          },
        },
        {
          email: {
            [Op.like]: `%${search}%`,
          },
        },
        {
          address: {
            [Op.like]: `%${search}%`,
          },
        },
      ];
    }

    if (role) {
      condition.role = role;
    }

const { sort, order } = req.query;

const users = await User.findAll({
  where: condition,

  attributes: {
    exclude: ["password"],
  },

  order: [
    [sort || "id", order || "ASC"],
  ],
});

    res.status(200).json(users);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getUserById = async (req, res) => {
  try {

    const user = await User.findByPk(
      req.params.id,
      {
        attributes: {
          exclude: ["password"],
        },
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

//admin controller
const getStores = async (req, res) => {
  try {
      const { sort, order } = req.query;


const stores = await Store.findAll({
  include: [
    {
      model: Rating,
      attributes: [],
    },
  ],

  attributes: [
    "id",
    "name",
    "email",
    "address",
    [
      require("sequelize").fn(
        "AVG",
        require("sequelize").col(
          "Ratings.rating"
        )
      ),
      "averageRating",
    ],
  ],

  group: ["Store.id"],

  order: [
    [sort || "id", order || "ASC"],
  ],
});

    res.status(200).json(stores);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getRatings = async (req, res) => {
  try {

    const ratings =
      await Rating.findAll({
        include: [
          {
            model: User,
            attributes: [
              "name",
              "email",
            ],
          },
          {
            model: Store,
            attributes: [
              "name",
            ],
          },
        ],
      });

    res.status(200).json(
      ratings
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
module.exports = {
  createUser,
  createStore,
  getDashboard,
  getUsers,
  getUserById,
  getStores,
  getRatings,
};