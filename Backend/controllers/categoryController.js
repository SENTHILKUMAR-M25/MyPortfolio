// controllers/categoryController.js
const Category = require("../models/Category");


const generateCategoryId = async () => {
  const lastCategory = await Category.findOne().sort({ createdAt: -1 });

  if (!lastCategory || !lastCategory.categoryId) {
    return "CAT-001";
  }

  const lastNumber = parseInt(lastCategory.categoryId.split("-")[1]);
  const newNumber = lastNumber + 1;

  return `CAT-${String(newNumber).padStart(3, "0")}`;
};

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const categoryId = await generateCategoryId();

    const category = await Category.create({
      categoryId,
      name: req.body.name,
      description: req.body.description
    });

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getCategories = async (req, res) => {
  const data = await Category.find();
  res.json(data);
};

// UPDATE
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findOneAndUpdate(
      { categoryId: req.params.id },
      { name: req.body.name, description: req.body.description },
      { new: true, runValidators: true }
    );
    if (!category) return res.status(404).json({ error: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  await Category.findOneAndDelete({ categoryId: req.params.id });
  res.json({ message: "Deleted" });
};