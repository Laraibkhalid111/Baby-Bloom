import jwt from "jsonwebtoken";

export const signAccessToken = (user) => {
  return jwt.sign(
    { role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    { algorithm: "HS256", subject: String(user._id) }
  );
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
    algorithms: ["HS256"]
  });
};
