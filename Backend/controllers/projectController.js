const Project = require("../models/Project");
const { uploadToCloudinary, deleteFromCloudinary } = require("../middleware/cloudinaryUpload");
const { generateSlug, ensureUniqueSlug } = require("../utils/generateSlug");

const toArray = (value) => {
  if (!value) return [];
  return Array.isArray(value) ? value : value.split(",").map((v) => v.trim());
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

const pick = (obj, keys) => {
  const result = {};
  for (const key of keys) {
    if (obj && key in obj) result[key] = obj[key];
  }
  return result;
};

const PROJECTION = [
  "_id", "slug", "title", "shortDesc", "detailedDesc", "category",
  "thumbnail", "techStack", "roles", "authentication",
  "uiHighlights", "businessLogicSimulation", "targetUsers",
  "futureEnhancements", "modules",
  "liveDemo", "github", "createdAt", "updatedAt",
];

const sanitize = (project) => pick(project, PROJECTION);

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
    });

    res.status(201).json(sanitize(project));
  } catch (err) {
    console.error("createProject error:", err);
    res.status(500).json({ error: "Failed to create project" });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const data = req.body;
    const existing = await Project.findOne({ slug: req.params.slug }).select("+thumbnail.publicId");
    if (!existing) return res.status(404).json({ error: "Project not found" });

    const rawSlug = generateSlug(data.title || existing.title);
    const slug = rawSlug !== existing.slug ? await ensureUniqueSlug(rawSlug, existing.slug) : existing.slug;

    let thumbnail = existing.thumbnail || { url: "", publicId: "" };

    if (req.file) {
      if (thumbnail.publicId) await deleteFromCloudinary(thumbnail.publicId);
      const result = await uploadToCloudinary(req.file.buffer, slug);
      thumbnail = { url: result.secure_url, publicId: result.public_id };
    }

    const updateData = {
      title: data.title,
      shortDesc: data.shortDesc,
      detailedDesc: data.detailedDesc,
      category: data.category,
      slug,
      thumbnail,
      ...buildArrays(data),
      techStack: buildTechStack(data),
      liveDemo: data.liveDemo,
      github: data.github,
    };

    const project = await Project.findOneAndUpdate(
      { _id: existing._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!project) return res.status(404).json({ error: "Project not found after update" });

    res.json(sanitize(project));
  } catch (err) {
    console.error("updateProject error:", err);
    res.status(500).json({ error: "Failed to update project" });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    const migrated = [];
    for (const proj of projects) {
      if (!proj.slug) {
        const slug = generateSlug(proj.title || "project");
        const uniqueSlug = await ensureUniqueSlug(slug);
        await Project.findByIdAndUpdate(proj._id, { slug: uniqueSlug });
        proj.slug = uniqueSlug;
      }
      migrated.push(proj);
    }
    res.json(migrated.map(sanitize));
  } catch (err) {
    console.error("getProjects error:", err);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
};

exports.getProjectBySlug = async (req, res) => {
  try {
    let project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) project = await Project.findById(req.params.slug).lean();
    if (!project) return res.status(404).json({ error: "Project not found" });

    if (!project.slug) {
      const slug = generateSlug(project.title || "project");
      const uniqueSlug = await ensureUniqueSlug(slug);
      await Project.findByIdAndUpdate(project._id, { slug: uniqueSlug });
      project.slug = uniqueSlug;
    }

    res.json(sanitize(project));
  } catch (err) {
    console.error("getProjectBySlug error:", err);
    res.status(500).json({ error: "Failed to fetch project" });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).select("+thumbnail.publicId");
    if (!project) {
      const byId = await Project.findById(req.params.slug).select("+thumbnail.publicId");
      if (!byId) return res.status(404).json({ error: "Project not found" });
      if (byId.thumbnail?.publicId) await deleteFromCloudinary(byId.thumbnail.publicId);
      await Project.findByIdAndDelete(byId._id);
      return res.json({ message: "Deleted" });
    }

    if (project.thumbnail?.publicId) await deleteFromCloudinary(project.thumbnail.publicId);
    await Project.findByIdAndDelete(project._id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("deleteProject error:", err);
    res.status(500).json({ error: "Failed to delete project" });
  }
};