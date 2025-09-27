import { createMainsQuestion,getAllMainsQuestions,getMainsQuestionById,updateMainsQuestion,deleteMainsQuestion } from "../controllers/mains.controller.js";
import express from "express"
const router = express.Router();

router.post("/", createMainsQuestion); // Create
router.get("/", getAllMainsQuestions); // Get all
router.get("/:id", getMainsQuestionById); // Get one
router.put("/:id", updateMainsQuestion); // Update
router.delete("/:id", deleteMainsQuestion); // Delete

export default router;
