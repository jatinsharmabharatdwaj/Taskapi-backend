import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import tasksRouter from "./routes/tasks.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/tasks", tasksRouter);

// health
app.get("/", (req, res) => res.send("Task API is running"));

// connect to DB & start
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(()=> {
  console.log("MongoDB connected");
  app.listen(PORT, ()=> console.log(`Server: http://localhost:${PORT}`));
})
.catch(err => {
  console.error("MongoDB connection error:", err);
});