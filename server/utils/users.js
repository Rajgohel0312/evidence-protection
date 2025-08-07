// utils/users.js
const jwt = require("jsonwebtoken");

const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "user", password: "user123", role: "user" },
  { username: "forensic", password: "forensic123", role: "forensic" },
  { username: "police", password: "police123", role: "police" },
];

function authenticateUser(username, password) {
  return users.find((u) => u.username === username && u.password === password);
}

function generateToken(user) {
  return jwt.sign({ username: user.username, role: user.role }, "yourSecretKey", {
    expiresIn: "1d",
  });
}

module.exports = { authenticateUser, generateToken };
