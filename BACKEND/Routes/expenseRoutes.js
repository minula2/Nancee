// Add this route to your expense routes file TEMPORARILY
// File: Routes/ExpenseRoutes.js

const express = require("express");
const router = express.Router();
const expenseController = require("../Controllers/expenseControllers");
const Expense = require("../Model/expenseModel");
const Manager = require("../Model/ManagerModel");

// CRUD routes
router.post("/", expenseController.createExpense);
router.get("/", expenseController.getExpenses);
router.get("/:id", expenseController.getExpenseById);
router.put("/:id", expenseController.updateExpense);
router.delete("/:id", expenseController.deleteExpense);

// TEMPORARY ROUTE - Add this to fix existing data, then remove it
router.post("/fix-data", async (req, res) => {
  try {
    console.log("Fixing existing expense data...");
    
    // Get all expenses
    const expenses = await Expense.find();
    console.log(`Found ${expenses.length} total expenses`);
    
    // Get all reps
    const reps = await Manager.find({ position: "Rep" });
    console.log(`Found ${reps.length} reps`);
    
    if (reps.length === 0) {
      return res.status(400).json({ 
        message: "No reps found. Please create managers with 'Rep' position first." 
      });
    }
    
    let fixedCount = 0;
    
    for (let expense of expenses) {
      let needsUpdate = false;
      let updateData = {};
      
      // Check if repName or repPosition is missing
      if (!expense.repName || expense.repName === "" || !expense.repPosition || expense.repPosition === "") {
        needsUpdate = true;
        
        if (expense.rep) {
          // Try to get rep data from the ID
          const rep = await Manager.findById(expense.rep);
          if (rep && rep.position === "Rep") {
            updateData.repName = rep.name;
            updateData.repPosition = rep.position;
          } else {
            // Assign first available rep
            updateData.rep = reps[0]._id;
            updateData.repName = reps[0].name;
            updateData.repPosition = reps[0].position;
          }
        } else {
          // No rep assigned, assign first available rep
          updateData.rep = reps[0]._id;
          updateData.repName = reps[0].name;
          updateData.repPosition = reps[0].position;
        }
      }
      
      if (needsUpdate) {
        await Expense.findByIdAndUpdate(expense._id, updateData);
        console.log(`Fixed expense ${expense._id}: ${updateData.repName}`);
        fixedCount++;
      }
    }
    
    res.json({ 
      message: `Successfully fixed ${fixedCount} expenses`, 
      fixedCount: fixedCount,
      totalExpenses: expenses.length 
    });
    
  } catch (error) {
    console.error("Error fixing data:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;