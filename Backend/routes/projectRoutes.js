const router = require("express").Router();
const upload = require("../config/multer");

const {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

router.get("/", getProjects);
router.get("/:slug", getProjectBySlug);

router.post("/", upload.single("thumbnail"), createProject);
router.put("/:slug", upload.single("thumbnail"), updateProject);

router.delete("/:slug", deleteProject);

module.exports = router;
