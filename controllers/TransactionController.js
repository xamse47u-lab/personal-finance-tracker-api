import Transaction from "../models/Transaction.js";

// 1. Create Transaction
export const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date } = req.validateData;

    const transaction = await Transaction.create({
      title,
      amount,
      type,
      category,
      date,
      user: req.user._id,
    });

    res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get My Transactions
export const getMyTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({
      user: req.user._id,
    }).sort({ date: -1 });

    res.status(200).json({
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Monthly Summary
export const getMonthlySummary = async (req, res, next) => {
  try {
    const now = new Date();

    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);

    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const summary = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: {
            $gte: startDate,
            $lt: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            type: "$type",
            category: "$category",
          },
          total: {
            $sum: { $abs: "$amount" },
          },
        },
      },
    ]);

    res.status(200).json({
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      summary,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update Transaction
// 4. Update Transaction
export const updateTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date } = req.validateData;

    const transaction = await Transaction.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        title,
        amount,
        type,
        category,
        date,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete Transaction
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
