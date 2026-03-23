const db = require('../db');

// REGISTER
exports.register = (req, res) => {
    const { name, email, password, organization } = req.body;

    const query = `
    INSERT INTO users (name, email, password, organization)
    VALUES (?, ?, ?, ?)
    `;

    db.run(query, [name, email, password, organization], function(err) {
        if (err) {
            return res.status(400).json({ error: "User already exists" });
        }

        res.json({ message: "Registered successfully" });
    });
};

// LOGIN
exports.login = (req, res) => {
    const { email, password } = req.body;

    const query = `
    SELECT * FROM users WHERE email = ? AND password = ?
    `;

    db.get(query, [email, password], (err, user) => {
        if (err || !user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        res.json({
            message: "Login successful",
            user
        });
    });
};