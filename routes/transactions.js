const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  confirmOnlinePayment,
  handleTransactionFailure,
} = require("../controllers/transactions");

const router = express.Router();

router.post("/", authMiddleware(["user", "admin"]), createTransaction);

router.post(
  "/payment-verify",
  authMiddleware(["user", "admin"]),
  confirmOnlinePayment
);

router.patch(
  "/:transaction_id/failed",
  authMiddleware(["user", "admin"]),
  handleTransactionFailure
);

router.get("/", authMiddleware(["user", "admin"]), getAllTransactions);

router.get(
  "/:transactionId",
  authMiddleware(["user", "admin"]),
  getTransactionById
);

module.exports = router;
