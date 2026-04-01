const express = require('express');
const {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transactionController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getTransactions) // Viewers, Analysts, Admins can view
  .post(protect, authorize('admin', 'analyst'), createTransaction); // Only Admins/Analysts can create

router.route('/:id')
  .get(protect, getTransaction)
  .put(protect, authorize('admin'), updateTransaction)  // Only Admin can update
  .delete(protect, authorize('admin'), deleteTransaction); // Only Admin can delete

module.exports = router;
