const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

// Store Owner -> Store
User.hasOne(Store, {
  foreignKey: "ownerId",
});

Store.belongsTo(User, {
  foreignKey: "ownerId",
});

// User -> Rating
User.hasMany(Rating, {
  foreignKey: "userId",
});

Rating.belongsTo(User, {
  foreignKey: "userId",
});

// Store -> Rating
Store.hasMany(Rating, {
  foreignKey: "storeId",
});

Rating.belongsTo(Store, {
  foreignKey: "storeId",
});

module.exports = {
  User,
  Store,
  Rating,
};
