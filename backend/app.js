// === skillpath/backend/app.js ===
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const { generalLimiter } = require("./middleware/rateLimiter");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const { swaggerUi, swaggerSpec } = require("./config/swagger");

const dashboardRoutes = require("./routes/dashboardRoutes");
const todayRoutes = require("./routes/todayRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
const goalRoutes = require("./routes/goalRoutes");
const moduleRoutes = require("./routes/moduleRoutes");
const publicRoutes = require("./routes/publicRoutes");
const statsRoutes = require("./routes/statsRoutes");
const reminderRoutes = require("./routes/reminderRoutes");
const journalRoutes = require("./routes/journalRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const tagRoutes = require("./routes/tagRoutes");
const reportRoutes = require("./routes/reportRoutes");
const publicModuleRoutes = require("./routes/publicModuleRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");
const friendRoutes = require("./routes/friendRoutes");
const commentRoutes = require("./routes/commentRoutes");
const exportRoutes = require("./routes/exportRoutes");
const searchRoutes = require("./routes/searchRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const timelineRoutes = require("./routes/timelineRoutes");

dotenv.config();
const app = express();

// Middlewares
app.use(cors({
  origin: ["http://localhost:5000", "http://localhost:5173"],
  credentials: true
}));
// app.use(cors())
app.use(express.json());
// app.use(mongoSanitize());
// app.use(xss());
app.use(generalLimiter);


// Routes
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/today", todayRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/modules", moduleRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/modules/public", publicModuleRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/friends", friendRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/timeline", timelineRoutes);




app.get("/", (req, res) => {
  res.send("SkillPath API is running");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
