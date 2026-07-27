const router = require("express").Router();
const upload = require("../config/multer");
const timeout = require("../middleware/timeout");

const {
  getProjects, getProjectBySlug,
  createProject, updateProject, deleteProject,
} = require("../controllers/projectController");

router.get("/", timeout(10000), getProjects);
router.get("/:slug", timeout(10000), getProjectBySlug);

router.post("/", timeout(30000), upload.single("thumbnail"), createProject);
router.put("/:slug", timeout(30000), upload.single("thumbnail"), updateProject);
router.delete("/:slug", timeout(10000), deleteProject);

module.exports = router;