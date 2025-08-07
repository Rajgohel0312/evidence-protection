const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const SECRET = "blockchain_secret_key";

const getUsers = () => {
  const data = fs.readFileSync(path.join(__dirname, "users.json"));
  return JSON.parse(data);
};

const authenticateUser = (username, password) => {
  const users = getUsers();
  return users.find(
    (u) => u.username === username && u.password === password
  );
};

const generateToken = (user) => {
  return jwt.sign(
    { username: user.username, role: user.role },
    SECRET,
    { expiresIn: "2h" }
  );
};

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).send("Access token missing");

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).send("Invalid or expired token");
  }
};

module.exports = {
  authenticateUser,
  generateToken,
  verifyToken,
};
