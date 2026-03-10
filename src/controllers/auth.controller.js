const userModel = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
/**
 * - user register model
 * - POST /api/auth/register
 */

async function userRegisterController(req, res) {
  const { email, password, name } = req.body;
  const isExists = await userModel.findOne({
    email: email,
  });

  if (isExists) {
    return res.status(422).json({
      message: "User already exists with this email",
      status: "failed",
    });
  }

  const user = await userModel.create({
    email,
    password,
    name,
  });

  const token = jwt.sign({ userId: user._id }.process.env.JWT_SECRET, {
    expiresIn: "3d",
  });

  res.cookies("token", token);
  res.status(201);

  res.status(201).json({
    user: {
      _id: user._id,
      email: user._email,
      name: user.name,
    },
    token,
  });
}

module.exports = {
  userRegisterController,
};
