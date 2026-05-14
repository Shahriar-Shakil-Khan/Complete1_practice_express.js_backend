import express, {  Request, Response } from "express";
import initDB from "./config/db";
import { userRoutes } from "./modules/student/student.routes";
import { assignmentRoutes } from "./modules/assignment/assignment.routes";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();
app.use(express.json());

initDB().catch((err) => {
  console.error("DB init failed:", err);
  process.exit(1);
});

app.get("/", (req: Request, res: Response) => {
  res.send("Student and Assignment Server");
});

// ================= USERS CRUD =================/
//app.use("/api/v1", userRoutes);

app.use("/students", userRoutes);

app.use("/assignment", assignmentRoutes);

//================== Auth Routes =================

app.use("/auth", authRoutes);


// ================= 404 =================
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

export default app;