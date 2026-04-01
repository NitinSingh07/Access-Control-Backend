const Transaction = require('../models/Transaction');

// @desc    Get dashboard summary
// @route   GET /api/v1/dashboard/summary
// @access  Private (Analyst & Admin only)
exports.getSummary = async (req, res, next) => {
  try {
    const transactions = await Transaction.find();

    let totalIncome = 0;
    let totalExpenses = 0;
    let categoryWise = {};

    transactions.forEach(t => {
      if (t.type === 'income') {
        totalIncome += t.amount;
      } else if (t.type === 'expense') {
        totalExpenses += t.amount;
      }

      if (!categoryWise[t.category]) {
        categoryWise[t.category] = { income: 0, expense: 0 };
      }
      
      categoryWise[t.category][t.type] += t.amount;
    });

    const netBalance = totalIncome - totalExpenses;

    // Get 5 recent activities
    const recentActivity = await Transaction.find().sort('-date').limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        netBalance,
        categoryWise,
        recentActivity
      }
    });

  } catch (err) {
    next(err);
  }
};
