const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { authenticateUser, generateToken, verifyToken } = require("./auth");

const users = [
    { id: 1, name: "admin", password: bcrypt.hashSync("admin123", 10), role: "admin" },
    { id: 2, name: "forensic", password: bcrypt.hashSync("f1234", 10), role: "forensic" },
    { id: 3, name: "police", password: bcrypt.hashSync("p1234", 10), role: "police" }
];

exports.login = (req, res) => {
    const { name, password } = req.body;
    const user = users.find(u => u.name === name);
    if (!user || !bcrypt.compareSync(password, user.password))
        return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, "SECRET_KEY", { expiresIn: '1d' });
    res.json({ token });
};
