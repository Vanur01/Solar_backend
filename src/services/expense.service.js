import Expense from "../models/expense.model.js";
import { AppError, NotFoundError } from "../errors/customError.js";

const handleError = (error, msg) => {
  if (error instanceof AppError) throw error;
  throw new AppError(error.message || msg, 500);
};

// Create
export const createExpenseService = async (data, currentUser) => {
  try {
    const expense = await Expense.create({
      ...data,
      createdBy: currentUser._id,
    });
    return expense;
  } catch (e) {
    handleError(e, "Failed to create expense");
  }
};

// List
export const getExpensesService = async (query, user) => {
  try {
    const { page = 1, limit = 10, search = "", status } = query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (status) filter.status = status;

    // TEAM only sees their own expenses
    if (user.role === "TEAM") filter.createdBy = user._id;

    if (search) filter.title = { $regex: search, $options: "i" };

    const expenses = await Expense.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 })
      .populate("createdBy", "name email")
      .populate("approvedBy", "name email");

    const total = await Expense.countDocuments(filter);

    return {
      expenses,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (e) {
    handleError(e, "Failed to fetch expenses");
  }
};

// getById
export const getExpenseByIdService = async (id) => {
  try {
    const expense = await Expense.findById(id)
      .populate("createdBy", "name email")
      .populate("approvedBy", "name email");

    if (!expense) throw new NotFoundError("Expense", id);
    return expense;
  } catch (e) {
    handleError(e, "Failed to fetch expense");
  }
};

// Update
export const updateExpenseService = async (id, data, userRole) => {
  try {
    const expense = await Expense.findById(id);
    if (!expense) throw new NotFoundError("Expense", id);

    if (userRole === "TEAM") delete data.status;

    Object.assign(expense, data);
    await expense.save();
    return expense;
  } catch (e) {
    handleError(e, "Failed to update expense");
  }
};

// Delete
export const deleteExpenseService = async (id, userRole) => {
  try {
    if (userRole !== "Head_office")
      throw new AppError("Only Head_office can delete expenses", 403);

    const exp = await Expense.findByIdAndDelete(id);
    if (!exp) throw new NotFoundError("Expense", id);

    return { message: "Expense deleted successfully" };
  } catch (e) {
    handleError(e, "Failed to delete expense");
  }
};

// Approve
export const approveExpenseService = async (id, user) => {
  try {
    if (!["ASM", "ZSM", "Head_office"].includes(user.role))
      throw new AppError("Only ASM/ZSM/Head_office can approve", 403);

    const expense = await Expense.findById(id);
    if (!expense) throw new NotFoundError("Expense", id);

    expense.status = "Approved";
    expense.approvedBy = user._id;
    await expense.save();

    return expense;
  } catch (e) {
    handleError(e, "Failed to approve expense");
  }
};

// Stats
export const getExpenseStatsService = async () => {
  try {
    const total = await Expense.countDocuments();
    const approved = await Expense.countDocuments({ status: "Approved" });
    const rejected = await Expense.countDocuments({ status: "Rejected" });
    const pending = await Expense.countDocuments({ status: "Pending" });
    return {
      total,
      approved,
      rejected,
      pending
    };
  } catch (e) {
    handleError(e, "Failed to fetch stats");
  }
};
