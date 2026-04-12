import jwt from "jsonwebtoken";
import statusText from "../utils/statustext.js";

const authMiddleware = (req, res, next) => {
  const authHeaders = req.headers.authorization;
  if (!authHeaders || !authHeaders.startsWith("Bearer")) {
    return res
      .status(401)
      .json({ status: statusText.FAIL, message: "No token provided" });
  }
  const token = authHeaders.split(" ")[1];

  try {
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verifyToken;
    next();
  } catch (error) {
    res
      .status(401)
      .json({ status: statusText.FAIL, message: "Invalid or expired token" });
  }
};

export default authMiddleware;
