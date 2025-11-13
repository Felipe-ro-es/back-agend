const db = require("../database");

exports.create = (req, res) => {
  const { client_id, date, description } = req.body;
  const user_id = req.user.id;

  db.run(
    `INSERT INTO schedules (user_id, client_id, date, description) VALUES (?,?,?,?)`,
    [user_id, client_id, date, description],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID, client_id, date, description });
    }
  );
};

exports.list = (req, res) => {
  const user_id = req.user.id;

  db.all(
    `
    SELECT s.*, c.name as client
    FROM schedules s 
    JOIN clients c ON s.client_id = c.id 
    WHERE s.user_id = ?
  `,
    [user_id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};
