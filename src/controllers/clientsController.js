const db = require("../database");

exports.create = (req, res) => {
  const { name, phone } = req.body;
  const user_id = req.user.id;

  db.run(
    `INSERT INTO clients (user_id, name, phone) VALUES (?,?,?)`,
    [user_id, name, phone],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID, name, phone });
    }
  );
};

exports.list = (req, res) => {
  const user_id = req.user.id;
  db.all(`SELECT * FROM clients WHERE user_id = ?`, [user_id], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};
