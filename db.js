const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(__dirname + '/../database/database.db', (err) => {
    if (err) {
        console.error("DB Error:", err.message);
    } else {
        console.log("Connected to SQLite DB");
    }
});

// Create Users Table
db.run(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    organization TEXT
)
`);


db.run(`
CREATE TABLE IF NOT EXISTS visitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    name TEXT,
    phone TEXT,
    purpose TEXT,
    photo TEXT,
    entry_time TEXT,
    exit_time TEXT,
    status TEXT
)
`);

module.exports = db;