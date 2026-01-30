import { Router } from "express";
import { authenticate, allowRoles } from "../middlewares/verifyToken.js";

import {
  getAllLeadsReportController,
  getInstallationReportController,
  getExpenseReportController,
} from "../controllers/report.controller.js";

const router = Router();

/* ===============================
   LEADS REPORT
================================ */
router.get(
  "/leads",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getAllLeadsReportController
);

/* ===============================
   INSTALLATION REPORT
================================ */
router.get(
  "/installations",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM"]),
  getInstallationReportController
);

/* ===============================
   EXPENSE REPORT
================================ */
router.get(
  "/expenses",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getExpenseReportController
);

export default router;
