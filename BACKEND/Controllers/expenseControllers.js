const Expense = require("../Model/expenseModel");
const Manager = require("../Model/ManagerModel");

// Create new expense
exports.createExpense = async (req, res) => {
  try {
    console.log("Create expense request body:", req.body);
    
    const { amount, expenseType, description, repId } = req.body;

    // Validate required fields
    if (!amount || !expenseType || !repId) {
      return res.status(400).json({ message: "Amount, Expense Type, and Rep are required." });
    }

    // Find manager with position "Rep"
    const rep = await Manager.findOne({ _id: repId, position: "Rep" });
    if (!rep) {
      return res.status(400).json({ message: "Rep not found" });
    }

    // Create expense with rep details
    const expense = await Expense.create({
      amount,
      expenseType,
      description,
      rep: rep._id,
      repName: rep.name,
      repPosition: rep.position,
    });

    console.log("Created expense:", expense);
    res.status(201).json(expense);
  } catch (error) {
    console.error("Create expense error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Get all expenses - SIMPLIFIED VERSION
exports.getExpenses = async (req, res) => {
  try {
    console.log("Fetching all expenses...");
    
    // Simple fetch without populate first
    const expenses = await Expense.find().sort({ createdAt: -1 });
    console.log("Found expenses:", expenses.length);
    console.log("Sample expense:", expenses[0]);
    
    // Return as-is first to see what we get
    res.json(expenses);
    
  } catch (error) {
    console.error("Get expenses error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get single expense by ID
exports.getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.json(expense);
  } catch (error) {
    console.error("Get expense by ID error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Update expense by ID
exports.updateExpense = async (req, res) => {
  try {
    console.log("Update expense request:", req.params.id, req.body);
    
    const { repId, amount, expenseType, description } = req.body;
    const updateData = { amount, expenseType, description };

    // If repId is provided, validate it's a Rep and update rep details
    if (repId) {
      const rep = await Manager.findOne({ _id: repId, position: "Rep" });
      if (!rep) {
        return res.status(400).json({ message: "Rep not found" });
      }
      updateData.rep = rep._id;
      updateData.repName = rep.name;
      updateData.repPosition = rep.position;
    }

    const expense = await Expense.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    console.log("Updated expense:", expense);
    res.json(expense);
  } catch (error) {
    console.error("Update expense error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Delete expense by ID
exports.deleteExpense = async (req, res) => {
  try {
    console.log("Deleting expense with ID:", req.params.id);
    
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    
    console.log("Deleted expense:", expense._id);
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ message: error.message });
  }
};