const router = require("express").Router();
const upload = require("../config/multer");

const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

// 🔥 file upload middleware added
router.get("/", getProjects);
router.get("/:id", getProjectById);

router.post("/", upload.single("image"), createProject);
router.put("/:id", upload.single("image"), updateProject);

router.delete("/:id", deleteProject);

module.exports = router;