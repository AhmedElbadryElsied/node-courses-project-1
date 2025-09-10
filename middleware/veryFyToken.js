const jwt = require("jsonwebtoken");
const appError = require("../utils/appError");
const { FAIL } = require("../utils/httpStatusText");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authentication"];

  if (!authHeader) {
    const error = appError.create(401, "The Tokin Is Required", FAIL);
    
    return next(error);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.role = decoded.role;
    return next();
  } catch (err) {
    const error = appError.create(401, "Invalid Tokin", FAIL);

    return next(error);
  }
};

module.exports = verifyToken;
