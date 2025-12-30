const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

/* ---------- Middleware ---------- */
app.use(cors());
app.use(express.json());

/* ---------- ROOT ROUTE (FIX) ---------- */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ---------- MongoDB Connection ---------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/productivity")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

/* ---------- API Routes ---------- */
app.use("/api/tasks", taskRoutes);

/* ---------- Server ---------- */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
