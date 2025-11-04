const userDB = require("../models/userModels");
const statusText = require("../utils/statustext");
const errorMiddleware = require("../middleware/errorMiddleware");

require("dotenv").config();

// Get all Users
const getAllUsers = errorMiddleware(async (req, res) => {
  const users = await userDB
    .find()
    .select("-Password -__v -_id -token -password");

  if (users.length === 0) {
    return res.status(404).json({
      status: statusText.FAIL,
      data: { message: "No Users Found" },
    });
  }
  res.status(200).json({ status: statusText.SUCCESS, data: { users } });
});

// Profile
const profile = errorMiddleware(async (req, res) => {
  const user = await userDB
    .findById(req.user.id)
    .select("-Password -__v -_id -token");

  if (!user) {
    return res.status(404).json({
      status: statusText.FAIL,
      data: { message: "User not found" },
    });
  }
  res.status(200).json({ status: statusText.SUCCESS, data: { user } });
});

// Update Profile
const updateProfile = errorMiddleware(async (req, res) => {
  console.log(req.file);

  const user = await userDB.findByIdAndUpdate(req.user.id, {
    $set: {
      ...req.body,
      avatar: { url: req.file.path, public_id: req.file.filename },
    },
  });

  if (!user) {
    return res.status(404).json({
      status: statusText.FAIL,
      data: { message: "User not found" },
    });
  }

  user.save();
  res
    .status(200)
    .json({ status: statusText.SUCCESS, message: "User Updated Successfuly" });
});

// Update User by ID

// Delete User by ID

module.exports = {
  getAllUsers,
  profile,
  updateProfile,
};
