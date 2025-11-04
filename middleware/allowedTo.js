const statusText = require("../utils/statustext");

const allowedTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      // 403 forbidden
      return res.status(403).json({
        status: statusText.FAIL,
        message: "You are not allowed to access this route",
      });
    }

    next();
  };
};

module.exports = allowedTo;
