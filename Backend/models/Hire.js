const mongoose = require("mongoose");

const hireSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    company: {
      type: String,
      default: "",
    },
    projectType: {
      type: String,
      enum: ["Web Application", "Mobile App", "API Development", "UI/UX Design", "Consulting", "Other"],
      default: "Web Application",
    },
    budget: {
      type: String,
      enum: ["$1k - $5k", "$5k - $10k", "$10k - $25k", "$25k+", "Not Sure"],
      default: "Not Sure",
    },
    message: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hire", hireSchema);