const router = require("express").Router();
const validate = require("../middlewares/validateMiddleware");
const { createLessonValidator } = require("../validators/lessonValidator");

const {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} = require("../controllers/lessonController");

router.post("/", createLessonValidator, validate, createLesson);
router.get("/", getLessons);
router.get("/:id", getLessonById);
router.put("/:id", updateLesson);
router.delete("/:id", deleteLesson);

module.exports = router;
