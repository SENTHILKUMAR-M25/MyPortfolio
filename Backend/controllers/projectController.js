const Project = require("../models/Project");
const { uploadToCloudinary, deleteFromCloudinary } = require("../middleware/cloudinaryUpload");
const { generateSlug, ensureUniqueSlug } = require("../utils/generateSlug");

const toArray = (value) => {
  if (!value) return [];
  return Array.isArray(value)
    ? value
    : value.split(",").map((v) => v.trim());
};

const buildTechStack = (data) => ({
  frontend: toArray(data.frontend),
  backend: toArray(data.backend),
  database: toArray(data.database),
  aiModel: toArray(data.aiModel),
  payment: toArray(data.payment),
  apiIntegration: toArray(data.apiIntegration),
  tooling: toArray(data.tooling),
  stateManagement: toArray(data.stateManagement),
  visualization: toArray(data.visualization),
});

const buildArrays = (data) => ({
  roles: toArray(data.roles),
  authentication: toArray(data.authentication),
  uiHighlights: toArray(data.uiHighlights),
  businessLogicSimulation: toArray(data.businessLogicSimulation),
  targetUsers: toArray(data.targetUsers),
  futureEnhancements: toArray(data.futureEnhancements),
});

exports.createProject = async (req, res) => {
  try {
    const data = req.body;
    const rawSlug = generateSlug(data.title || data.slug);
    const slug = await ensureUniqueSlug(rawSlug);

    let thumbnail = { url: "", publicId: "" };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, slug);
      thumbnail = { url: result.secure_url, publicId: result.public_id };
    }

    const project = await Project.create({
      ...data,
      slug,
      thumbnail,
      ...buildArrays(data),
      techStack: buildTechStack(data),
      image: "",
    });

    res.json(project);
  } catch (err) {
    console.error("❌ createProject error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const data = req.body;
    let existing = await Project.findOne({ slug: req.params.slug });

    if (!existing) {
      existing = await Project.findById(req.params.slug);
    }

    if (!existing) {
      return res.status(404).json({ error: "Project not found" });
    }

    await migrateProject(existing);

    const rawSlug = generateSlug(data.title || existing.title);
    const slug = rawSlug !== existing.slug
      ? await ensureUniqueSlug(rawSlug, existing.slug)
      : existing.slug;

    let thumbnail = existing.thumbnail || { url: "", publicId: "" };

    if (req.file) {
      if (thumbnail.publicId) {
        await deleteFromCloudinary(thumbnail.publicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, slug);
      thumbnail = { url: result.secure_url, publicId: result.public_id };
    }

    const updateData = {
      ...data,
      slug,
      thumbnail,
      ...buildArrays(data),
      techStack: buildTechStack(data),
    };

    const project = await Project.findOneAndUpdate(
      { _id: existing._id },
      updateData,
      { new: true }
    );

    res.json(project);
  } catch (err) {
    console.error("❌ updateProject error:", err);
    res.status(500).json({ error: err.message });
  }
};

const migrateProject = async (project) => {
  if (!project.slug) {
    const slug = generateSlug(project.title || "project");
    const uniqueSlug = await ensureUniqueSlug(slug);
    await Project.findByIdAndUpdate(project._id, { slug: uniqueSlug });
    project.slug = uniqueSlug;
  }
  return project;
};

exports.getProjects = async (req, res) => {
  try {
    const data = await Project.find();
    for (const proj of data) {
      await migrateProject(proj);
    }
    const migrated = await Project.find();
    res.status(200).json(migrated);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProjectBySlug = async (req, res) => {
  try {
    let data = await Project.findOne({ slug: req.params.slug });
    if (!data) {
      data = await Project.findById(req.params.slug);
    }
    if (data) await migrateProject(data);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    let project = await Project.findOne({ slug: req.params.slug });

    if (!project) {
      project = await Project.findById(req.params.slug);
    }

    if (project) {
      if (project.thumbnail && project.thumbnail.publicId) {
        await deleteFromCloudinary(project.thumbnail.publicId);
      }
      await Project.findOneAndDelete({ _id: project._id });
    }

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
