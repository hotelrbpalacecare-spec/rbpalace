const jwt = require("jsonwebtoken");
const { User } = require("../models");

function middleware(role) {
  return async (req, res, next) => {
    const token = req.get("Authorization");

    if (!token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({ error: "Token Expired" });
    }

    if (!decodedToken) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const user = await User.findByPk(decodedToken.userId);
      if (!user) {
        return res.status(401).json({ error: "User not found" });
      }

      if (user.status !== "active")
        return res.status(401).json({
          error:
            user.status === "requested"
              ? "Your account isn't approved yet."
              : "Your account is suspended.",
          suspension_reason: user.suspension_reason,
        });

      req.user = user;

      if (!role.includes(user.role)) {
        return res.status(403).json({ error: "Forbidden" });
      }
    } catch (error) {
      res.status(500);
      return next({ userError: "Not authenticated", error });
    }

    next();
  };
}

module.exports = middleware;
