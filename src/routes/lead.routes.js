import { Router } from "express";
import {
  createLeadController,
  getLeadsController,
  getLeadByIdController,
  updateLeadController,
  deleteLeadController,
  assignLeadController,
  importLeadsController,
  getLeadFunnelController,
  getMissedLeadsController,
  exportLeadsToCSVController,
  bulkAssignLeadsController,
  getLeadStatsController,
  getVisitSummaryController,
  getRegistrationSummaryController,
  getBankLoanSummaryController,
  getDisbursementSummaryController,
  getInstallationSummaryController,
  uploadLeadController,
  getHeadOfficeAndZSMController,
  getASMController,
  getTEAMController,
  getDocumentSummaryController,
  getBankAtPendingController,
  registrationUploadController,
} from "../controllers/lead.controller.js";
import { authenticate, allowRoles } from "../middlewares/verifyToken.js";
const router = Router();
import { upload } from "../middlewares/upload.js";

// ==================== CRUD OPERATIONS ====================
router.post(
  "/create",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM"]),
  createLeadController
);

router.get(
  "/getAll",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getLeadsController
);

router.get(
  "/getLeadById/:id",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getLeadByIdController
);

router.put(
  "/updateLead/:id",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  updateLeadController
);

router.delete(
  "/deleteLead",
  authenticate,
  allowRoles(["Head_office", "ZSM"]),
  deleteLeadController
);
/* 🔹 Upload Aadhaar, PAN, Passbook, Other Documents */
router.put(
  "/upload/:id/upload-documents",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  upload("", "IMAGES", 10).fields([
    { name: "aadhaar", maxCount: 1 },
    { name: "panCard", maxCount: 1 },
    { name: "passbook", maxCount: 1 },
    { name: "otherDocuments", maxCount: 5 },
  ]),
  uploadLeadController
);

// ==================== ASSIGNMENT & DISTRIBUTION ====================

// Single lead assignment
router.post(
  "/assign",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM"]),
  assignLeadController
);

// Bulk assign leads to a manager (ZSM/Head_office)
router.post(
  "/bulk-assign",
  authenticate,
  allowRoles(["Head_office", "ZSM"]),
  bulkAssignLeadsController
);

// ==================== MISSED LEADS MANAGEMENT ====================
router.get(
  "/missed",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getMissedLeadsController
);

// ==================== ANALYTICS & REPORTS ====================
router.get(
  "/funnel",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getLeadFunnelController
);

// ==================== IMPORT/EXPORT ====================
router.post(
  "/import",
  upload("import", "IMPORT", 1).single("file"),
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  importLeadsController
);

router.get(
  "/exports",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  exportLeadsToCSVController
);

router.get(
  "/stats",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getLeadStatsController
);

router.get(
  "/visitSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getVisitSummaryController
);

router.get(
  "/registrationSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getRegistrationSummaryController
);

router.get(
  "/bankLoanSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getBankLoanSummaryController
);

router.get(
  "/disbursementSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getDisbursementSummaryController
);

router.get(
  "/installationSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getInstallationSummaryController
);

router.get(
  "/DocumentSummary",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getDocumentSummaryController
);

router.get(
  "/HeadOfficeDashboard",
  authenticate,
  allowRoles(["Head_office", "ZSM"]),
  getHeadOfficeAndZSMController
);

router.get(
  "/ASMDashboard",
  authenticate,
  allowRoles(["ASM"]),
  getASMController
);

router.get(
  "/TEAMDashboard",
  authenticate,
  allowRoles(["TEAM"]),
  getTEAMController
);

router.get(
  "/bankingAtPending",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  getBankAtPendingController
);

router.post(
  "/registration/:id/document-upload",
  authenticate,
  allowRoles(["Head_office", "ZSM", "ASM", "TEAM"]),
  upload("", "IMAGES", 10).fields([{ name: "document", maxCount: 1 }]),
  registrationUploadController
);


export default router;
