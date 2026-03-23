const db = require('../db');

// ADD VISITOR
exports.addVisitor = (req, res) => {
    const { user_id, name, phone, purpose, photo } = req.body;

    const query = `
    INSERT INTO visitors (user_id, name, phone, purpose, photo, entry_time, status)
    VALUES (?, ?, ?, ?, ?, datetime('now', 'localtime'), 'INSIDE')
    `;

    db.run(query, [user_id, name, phone, purpose, photo], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({ message: "Visitor Added Successfully" });
    });
};

// GET ALL
exports.getAllVisitors = (req, res) => {
    const user_id = req.params.user_id;

    db.all(
        "SELECT * FROM visitors WHERE user_id = ? ORDER BY id DESC",
        [user_id],
        (err, rows) => {
            res.json(rows);
        }
    );
};

// EXIT VISITOR
exports.exitVisitor = (req, res) => {
    const id = req.params.id;

    db.run(
        "UPDATE visitors SET exit_time = datetime('now', 'localtime'), status = 'EXIT' WHERE id = ?",
        [id],
        () => {
            res.json({ message: "Visitor Exited" });
        }
    );
};

// STATS
exports.getStats = (req, res) => {
    const user_id = req.params.user_id;

    const query = `
    SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status='INSIDE' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status='EXIT' THEN 1 ELSE 0 END) as exited
    FROM visitors
    WHERE user_id = ?
    `;

    db.get(query, [user_id], (err, row) => {
        res.json(row);
    });
};

// REPORT (FIXED 🔥)
exports.getReport = (req, res) => {
    const { user_id, date } = req.params;

    const start = date + " 00:00:00";
    const end = date + " 23:59:59";

    const query = `
    SELECT * FROM visitors
    WHERE user_id = ?
    AND entry_time BETWEEN ? AND ?
    ORDER BY entry_time DESC
    `;

    db.all(query, [user_id, start, end], (err, rows) => {
        res.json(rows);
    });
};