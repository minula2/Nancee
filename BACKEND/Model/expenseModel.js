const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "Amount is required"],
    },
    expenseType: {
      type: String,
      required: [true, "Expense type is required"],
    },
    description: {
      type: String,
    },
    rep: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager", // Reference to Manager collection
      required: [true, "Rep (Manager) is required"],
    },
    repName: {
      type: String,
      required: [true, "Rep name is required"],
    },
    repPosition: {
      type: String,
      required: [true, "Rep position is required"],
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

module.exports = mongoose.model("Expense", expenseSchema);
