import { Router } from "express";
import { authenticate, allowRoles } from "../middlewares/verifyToken.js";

import {
  createExpenseController,
  getExpensesController,
  getExpenseController,
  updateExpenseController,
  deleteExpenseController,
  approveExpenseController,
  getExpenseStatsController,
} from "../controllers/expense.controller.js";

const router = Router();

router.post(
  "/create",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  createExpenseController
);

router.get(
  "/getAll",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getExpensesController
);

router.get(
  "/getById/:id",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getExpenseController
);

router.put(
  "/update/:id",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  updateExpenseController
);

router.put(
  "/approve/:id",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM"]),
  approveExpenseController
);

router.delete(
  "/delete/:id",
  authenticate,
  allowRoles(["Head_office"]),
  deleteExpenseController
);

router.get(
  "/stats",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getExpenseStatsController
);

export default router;
