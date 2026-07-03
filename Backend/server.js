
// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();

// /* =========================
//    MIDDLEWARE
// ========================= */

// // JSON parser
// app.use(express.json());

// // CORS (better config for frontend/backend)
// app.use(
//   cors({
//     origin: "*", // you can restrict later to frontend URL
//     methods: ["GET", "POST", "PUT", "DELETE"],
//   })
// );

// // Static uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// /* =========================
//    ROUTES
// ========================= */
// app.use("/api/projects", require("./routes/projectRoutes"));
// app.use("/api/category", require("./routes/categoryRoutes"));
// app.use("/api/contact", require("./routes/contactRoutes"));

// /* =========================
//    HEALTH CHECK ROUTE
// ========================= */
// app.get("/", (req, res) => {
//   res.send("🚀 Backend is running successfully");
// });

// /* =========================
//    GLOBAL ERROR HANDLER
// ========================= */
// app.use((err, req, res, next) => {
//   console.error("🔥 SERVER ERROR:", err.message);

//   res.status(500).json({
//     success: false,
//     message: "Internal Server Error",
//     error: err.message,
//   });
// });

// /* =========================
//    START SERVER
// ========================= */
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const helmet = require("helmet");

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

/* =========================
   TRUST PROXY (Render)
========================= */
app.set("trust proxy", 1);

/* =========================
   MIDDLEWARE
========================= */

// Security headers
app.use(helmet());

// JSON parser
app.use(express.json());


app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // Postman / server-to-server

      const allowed = [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://portfolio-036e.onrender.com"
      ];

      if (allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS blocked: " + origin));
      }
    },
    credentials: true,
  })
);

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* =========================
   ROUTES
========================= */

app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/category", require("./routes/categoryRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

/* =========================
   HEALTH CHECK ROUTE
========================= */
app.get("/", (req, res) => {
  res.status(200).send("🚀 Backend is running successfully");
});

/* =========================
   404 HANDLER
========================= */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */
app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});