import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// IMPORTANT: use .js at the end of paths
import connectDB from "./config/database.js";
import authRoutes from "./Routes/auth.routes.js";
import taskRoutes from "./Routes/task.routes.js";
import adminRoutes from "./Routes/admin.routes.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/admin", adminRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend API is running successfully 🚀");
});

// connect to DB
connectDB();

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
