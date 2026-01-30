import {
    createExpenseService,
    getExpensesService,
    updateExpenseService,
    deleteExpenseService,
    approveExpenseService,
    getExpenseByIdService,
    getExpenseStatsService,
  } from "../services/expense.service.js";
  import { sendResponse } from "../utils/response.js";
  
  export const createExpenseController = async (req, res, next) => {
    try {
      const data = await createExpenseService(req.body, req.user);
      sendResponse(res, 201, "Expense created", data);
    } catch (e) {
      next(e);
    }
  };
  
  export const getExpensesController = async (req, res, next) => {
    try {
      const data = await getExpensesService(req.query, req.user);
      sendResponse(res, 200, "Expenses fetched", data);
    } catch (e) {
      next(e);
    }
  };
  
  export const getExpenseController = async (req, res, next) => {
    try {
      const data = await getExpenseByIdService(req.params.id);
      sendResponse(res, 200, "Expense fetched", data);
    } catch (e) {
      next(e);
    }
  };
  
  export const updateExpenseController = async (req, res, next) => {
    try {
      const data = await updateExpenseService(
        req.params.id,
        req.body,
        req.user.role
      );
      sendResponse(res, 200, "Expense updated", data);
    } catch (e) {
      next(e);
    }
  };
  
  export const deleteExpenseController = async (req, res, next) => {
    try {
      const data = await deleteExpenseService(req.params.id, req.user.role);
      sendResponse(res, 200, data.message, null);
    } catch (e) {
      next(e);
    }
  };
  
  export const approveExpenseController = async (req, res, next) => {
    try {
      const data = await approveExpenseService(req.params.id, req.user);
      sendResponse(res, 200, "Expense approved", data);
    } catch (e) {
      next(e);
    }
  };
  
  export const getExpenseStatsController = async (req, res, next) => {
    try {
      const stats = await getExpenseStatsService();
      sendResponse(res, 200, "Stats fetched", stats);
    } catch (e) {
      next(e);
    }
  };
  