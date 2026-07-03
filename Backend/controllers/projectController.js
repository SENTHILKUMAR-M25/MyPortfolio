const Project = require("../models/Project");

// helper: convert comma string → array
const toArray = (value) => {
  if (!value) return [];
  return Array.isArray(value)
    ? value
    : value.split(",").map((v) => v.trim());
};

// 🔥 ID generator
const generateProjectId = async () => {
  const lastProject = await Project.findOne()
    .sort({ createdAt: -1 })
    .select("id");

  if (!lastProject || !lastProject.id || !lastProject.id.includes("-")) {
    return "pro-001";
  }

  const lastNumber = parseInt(lastProject.id.split("-")[1]) || 0;
  return `pro-${String(lastNumber + 1).padStart(3, "0")}`;
};
// CREATE
exports.createProject = async (req, res) => {
  try {
    const data = req.body;

    const projectId = await generateProjectId();

    const project = await Project.create({
      ...data,

      id: projectId, // 🔥 AUTO ID

      roles: toArray(data.roles),
      authentication: toArray(data.authentication),

      uiHighlights: toArray(data.uiHighlights),
      businessLogicSimulation: toArray(data.businessLogicSimulation),
      targetUsers: toArray(data.targetUsers),
      futureEnhancements: toArray(data.futureEnhancements),

      techStack: {
        frontend: toArray(data.frontend),
        backend: toArray(data.backend),
        database: toArray(data.database),
        aiModel: toArray(data.aiModel),
        payment: toArray(data.payment),
        apiIntegration: toArray(data.apiIntegration),
        tooling: toArray(data.tooling),
        stateManagement: toArray(data.stateManagement),
        visualization: toArray(data.visualization)
      },

      image: req.file ? `/uploads/${req.file.filename}` : ""
    });

    res.json(project);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// UPDATE
exports.updateProject = async (req, res) => {
  try {
    const data = req.body;

    const updateData = {
      ...data,

      roles: toArray(data.roles),
      authentication: toArray(data.authentication),

      uiHighlights: toArray(data.uiHighlights),
      businessLogicSimulation: toArray(data.businessLogicSimulation),
      targetUsers: toArray(data.targetUsers),
      futureEnhancements: toArray(data.futureEnhancements),

      techStack: {
        frontend: toArray(data.frontend),
        backend: toArray(data.backend),
        database: toArray(data.database),
        aiModel: toArray(data.aiModel),
        payment: toArray(data.payment),
        apiIntegration: toArray(data.apiIntegration),
        tooling: toArray(data.tooling),
        stateManagement: toArray(data.stateManagement),
        visualization: toArray(data.visualization)
      }
    };

    // if new image uploaded
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const project = await Project.findOneAndUpdate(
      { id: req.params.id },
      updateData,
      { new: true }
    );

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// // GET ALL
// exports.getProjects = async (req, res) => {
//   const data = await Project.find();
//   res.json(data);
// };
exports.getProjects = async (req, res) => {
  try {
    console.log("🔥 GET PROJECTS HIT");

    const data = await Project.find();

    console.log("✅ Projects:", data);

    res.status(200).json(data);

  } catch (err) {
    console.error("❌ ERROR IN getProjects:");
    console.error(err); // FULL ERROR

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// GET ONE
exports.getProjectById = async (req, res) => {
  const data = await Project.findOne({ id: req.params.id });
  res.json(data);
};

// DELETE
exports.deleteProject = async (req, res) => {
  await Project.findOneAndDelete({ id: req.params.id });
  res.json({ message: "Deleted" });
};