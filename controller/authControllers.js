import bcrypt from "bcryptjs";
import userDB from "../models/userModels.js";
import statusText from "../utils/statustext.js";
import errorMiddleware from "../middleware/errorMiddleware.js";
import generateToken from "../utils/generateToken.js";

// Register
export const register = errorMiddleware(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({
      status: statusText.FAIL,
      message: "Please provide all required fields",
    });
  }
  if (password.length < 6) {
    return res.status(400).json({
      status: statusText.FAIL,
      message: "Password must be at least 6 characters",
    });
  }

  // Check if user already exists
  const existingUser = await userDB.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      status: statusText.FAIL,
      message: "User already exists",
    });
  }

  // Hash password
  const codedPassword = await bcrypt.hash(password, 10);
  const newUser = await userDB.create({
    firstName,
    lastName,
    email,
    Password: codedPassword,
  });

  newUser.save();
  res
    .status(201)
    .json({ status: statusText.SUCCESS, message: "User created successfully" });
});

// Login
export const login = errorMiddleware(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({
      status: statusText.FAIL,
      message: "Please provide all required fields",
    });
  }

  // Check if user exists
  const user = await userDB.findOne({ email });

  if (!user) {
    return res.status(404).json({
      status: statusText.FAIL,
      message: "User does not exist",
    });
  }

  // Decoded password
  const decodedPassword = await bcrypt.compare(password, user.Password);
  if (!decodedPassword) {
    return res.status(401).json({
      status: statusText.FAIL,
      message: "Invalid Password",
    });
  }

  // Generate JWT Token
  const token = generateToken({
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
  });

  user.token = token;
  user.save();

  const currentUser = await userDB.findOne({ email }).select("-Password");

  res
    .status(200)
    .json({ status: statusText.SUCCESS, data: { user: currentUser } });
});
