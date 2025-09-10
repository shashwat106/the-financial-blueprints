import express from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { getUserIncome, saveIncome, deleteIncome, Income } from "../utils/dataStore";

const router = express.Router();

// Get user's income
router.get("/", (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId!;
    const income = getUserIncome(userId);
    
    if (!income) {
      return res.json({ monthlyAmount: 0 });
    }
    
    res.json(income);
  } catch (error) {
    res.status(500).json({ message: "Error fetching income" });
  }
});

// Set or update user's income
router.post("/", (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId!;
    const { monthlyAmount, source } = req.body;

    if (!monthlyAmount || monthlyAmount < 0) {
      return res.status(400).json({ message: "Valid monthly amount is required" });
    }

    const income: Income = {
      id: Date.now().toString(),
      userId,
      monthlyAmount: parseFloat(monthlyAmount),
      source: source || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveIncome(income);
    res.status(201).json(income);
  } catch (error) {
    res.status(500).json({ message: "Error saving income" });
  }
});

// Delete user's income
router.delete("/", (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId!;
    deleteIncome(userId);
    res.json({ message: "Income deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting income" });
  }
});

export default router;