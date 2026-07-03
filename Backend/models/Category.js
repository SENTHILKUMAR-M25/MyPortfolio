// models/Category.js
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    categoryId: { type: String, unique: true }, // CAT-001
    name: { type: String, required: true },
    description: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);