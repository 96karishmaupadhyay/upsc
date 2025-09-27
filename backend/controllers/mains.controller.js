import Mains from "../models/mains.model.js";

// Create a new Mains question
export const createMainsQuestion = async (req, res) => {
  try {
    const { question, answer, subject, year, paidType } = req.body;

    const newMainsQuestion = new Mains({ question, answer, subject, year, paidType });
    await newMainsQuestion.save();

    res.status(201).json({
      success: true,
      message: "Question Added Successfully",
      data: newMainsQuestion,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Get all Mains questions
export const getAllMainsQuestions = async (req, res) => {
  try {
    const questions = await Mains.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: questions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Get a single Mains question by ID
export const getMainsQuestionById = async (req, res) => {
  try {
    const question = await Mains.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: "Question not found" });
    }
    res.status(200).json({ success: true, data: question });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Update a Mains question
export const updateMainsQuestion = async (req, res) => {
  try {
    const { question, answer, subject, year, paidType } = req.body;
    const updatedQuestion = await Mains.findByIdAndUpdate(
      req.params.id,
      { question, answer, subject, year, paidType },
      { new: true }
    );

    if (!updatedQuestion) {
      return res.status(404).json({ success: false, message: "Question not found" });
    }

    res.status(200).json({
      success: true,
      message: "Question Updated Successfully",
      data: updatedQuestion,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete a Mains question
export const deleteMainsQuestion = async (req, res) => {
  try {
    const deletedQuestion = await Mains.findByIdAndDelete(req.params.id);

    if (!deletedQuestion) {
      return res.status(404).json({ success: false, message: "Question not found" });
    }

    res.status(200).json({
      success: true,
      message: "Question Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
