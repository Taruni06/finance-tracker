const router = require("express").Router();

const auth = require("../middleware/auth");

const {
  addTransaction,
  getTransactions,
  deleteTransaction
} = require("../controllers/transactionController");

router.get("/", auth, getTransactions);

router.post("/", auth, addTransaction);

router.delete("/:id", auth, deleteTransaction);

module.exports = router;