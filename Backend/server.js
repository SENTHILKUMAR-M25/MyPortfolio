const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const helmet = require("helmet");
const compression = require("compression");

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.set("trust proxy", 1);

app.use(compression());

app.use(helmet({
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    const allowed = [
      "http://localhost:5173",
      "https://my-portfolio-qpnl.vercel.app",
    ];
    if (allowed.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS blocked: " + origin));
    }
  },
  credentials: true,
}));

app.use("/uploads", express.static(path.join(__dirname, "uploads"), {
  setHeaders: (res) => {
    res.set("Cross-Origin-Resource-Policy", "cross-origin");
    res.set("Cache-Control", "public, max-age=31536000, immutable");
  },
}));

app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/category", require("./routes/categoryRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/hire", require("./routes/hireRoutes"));

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "Backend is running" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "File size exceeds 5MB limit" });
  }
  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({ error: "Unexpected file field" });
  }
  if (err.message?.includes("Only JPG")) {
    return res.status(400).json({ error: err.message });
  }
  console.error("Server error:", err.message);
  res.status(err.status || 500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});