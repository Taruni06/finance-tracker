const db = require("../db");

exports.getTransactions = (req, res) => {

  db.query(
    "SELECT * FROM transactions WHERE user_id = ?",
    [req.user.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

exports.addTransaction = (req, res) => {

  const { title, amount, type } = req.body;

  db.query(
    "INSERT INTO transactions(user_id, title, amount, type) VALUES (?, ?, ?, ?)",
    [req.user.id, title, amount, type],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Transaction Added"
      });
    }
  );
};

exports.deleteTransaction = (req, res) => {

  db.query(
    "DELETE FROM transactions WHERE id = ?",
    [req.params.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Deleted"
      });
    }
  );
};