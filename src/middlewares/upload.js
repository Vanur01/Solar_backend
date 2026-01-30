import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

/* 🔹 Base upload directory (EC2) */
const BASE_UPLOAD_PATH = "/var/www/saurashakti/public";

/* 🔹 Allowed IMAGE + EXCEL + CSV types */
const FILE_TYPES = {
  mimeTypes: [
    // Images
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",

    // Excel & CSV
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/csv",
  ],
  extensions: [
    // Images
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".gif",

    // Excel & CSV
    ".xls",
    ".xlsx",
    ".csv",
  ],
  maxSize: 20 * 1024 * 1024, // 20MB (safe for Excel)
};

/* 🔹 Storage */
const createStorage = (subfolder = "") =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadPath = path.join(BASE_UPLOAD_PATH, subfolder);

      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const filename = `${Date.now()}_${uuidv4()}${ext}`;
      cb(null, filename);
    },
  });

/* 🔹 File Filter (Images + Excel + CSV only) */
const fileFilter = (req, file, cb) => {
  const mime = file.mimetype.toLowerCase();
  const ext = path.extname(file.originalname).toLowerCase();

  if (
    FILE_TYPES.mimeTypes.includes(mime) &&
    FILE_TYPES.extensions.includes(ext)
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only images, Excel (.xls, .xlsx) and CSV files are allowed"
      ),
      false
    );
  }
};

/* 🔹 Upload Middleware */
export const upload = (subfolder = "", maxFiles = 5) =>
  multer({
    storage: createStorage(subfolder),
    fileFilter,
    limits: {
      fileSize: FILE_TYPES.maxSize,
      files: maxFiles,
    },
  });

/* 🔹 Multer Error Handler */
export const handleUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.message?.includes("Invalid file type")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  next(err);
};
