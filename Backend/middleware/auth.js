import { verifyAccessToken } from "../utils/tokens.js";

export const authenticate = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").trim().split(/\s+/);

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token required" });
  }

  try {
    const payload = verifyAccessToken(token);

    if (!payload.sub || !payload.role) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
