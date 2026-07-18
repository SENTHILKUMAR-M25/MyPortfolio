const Project = require("../models/Project");

const generateSlug = (title) => {
  if (!title) return "";
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const ensureUniqueSlug = async (baseSlug, excludeSlug) => {
  if (!baseSlug) return "";

  let slug = baseSlug;
  let counter = 0;

  while (true) {
    const existing = await Project.findOne({
      slug,
      ...(excludeSlug ? { slug: { $ne: excludeSlug } } : {}),
    });

    if (!existing) return slug;

    counter++;
    slug = `${baseSlug}-${counter}`;
  }
};

module.exports = { generateSlug, ensureUniqueSlug };
