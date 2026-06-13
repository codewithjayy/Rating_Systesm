const { body, validationResult } =
require("express-validator");

const registerValidation = [

  body("name")
    .isLength({
      min: 20,
      max: 60,
    })
    .withMessage(
      "Name must be between 20 and 60 characters"
    ),

  body("email")
    .isEmail()
    .withMessage(
      "Invalid Email"
    ),

  body("address")
    .isLength({
      max: 400,
    })
    .withMessage(
      "Address maximum 400 characters"
    ),

  body("password")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])/
    )
    .withMessage(
      "Password must contain uppercase and special character"
    )
    .isLength({
      min: 8,
      max: 16,
    })
    .withMessage(
      "Password must be 8-16 characters"
    ),

  (req, res, next) => {

    const errors =
      validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];

module.exports = {
  registerValidation,
};