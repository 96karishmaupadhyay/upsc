import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import userRouter from "./routes/users.route.js";
import mainsRouter from './routes/mains.route.js'

dotenv.config();

const app = express();

// Middleware 
app.use(cors());
app.use(express.json());

// MongoDB connection
const PORT = process.env.PORT || 5000;
const MONGO_DBURL = process.env.DB;

mongoose.connect(MONGO_DBURL)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log("MongoDB connection error:", err));


//admin routes
app.use("/admin/mains",mainsRouter)
// Routes
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// User routes
app.use("/api/user", userRouter);


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});