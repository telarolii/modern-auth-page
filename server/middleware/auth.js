const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "Acesso negado. Token ausente." });
  }

  try {
    const cleanToken = token.replace(/^Bearer\s/, "");

    const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {}
};

module.exports = auth;
