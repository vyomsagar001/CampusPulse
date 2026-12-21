const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authenticate the token, then load the current role from the database.
// Never use a role supplied by the browser or an old JWT.
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.userId) {
      return res.status(401).json({ message: "Invalid authentication token" });
    }

    const user = await User.findById(decoded.userId).select("_id role");

    if (!user) {
      return res.status(401).json({ message: "User account no longer exists" });
    }

    req.user = { userId: user._id.toString(), role: user.role };
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = protect;
