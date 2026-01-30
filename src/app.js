import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import apiV1Router from "./routes/index.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://solar-dun-seven.vercel.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.options("*", cors());

app.use(express.json({ limit: "500mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.get("/health", (req, res) => {
  res.send("backend working running successfully");
});

// // Rate Limiter
// const limiter = rateLimit({
//   windowMs: 10 * 60 * 1000,
//   max: 1000,
//   message: "Too many requests from this IP, please try again later."
// });

// app.use(limiter);

// Static files
const __dirname = path.resolve();
const staticPath = path.join(__dirname, "public");
app.use(express.static(path.join(__dirname, '../build')));
app.use(
  "/public",
  express.static(staticPath, {
    setHeaders: (res, filePath) => {
      res.set("Cross-Origin-Opener-Policy", "cross-origin");
      res.set("Cross-Origin-Resource-Policy", "cross-origin");

      const ext = path.extname(filePath).toLowerCase();
      const contentTypes = {
        ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".pdf": "application/pdf",
      };

      if (contentTypes[ext]) {
        res.setHeader("Content-Type", contentTypes[ext]);
      }
    },
  })
);

// Routes
app.use("/api/v1", apiV1Router);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
