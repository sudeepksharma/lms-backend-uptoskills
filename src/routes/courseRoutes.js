const router = require("express").Router();
const validate = require("../middlewares/validateMiddleware");
const { createCourseValidator } = require("../validators/courseValidator");
const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

router.post("/", createCourseValidator, validate, createCourse);
router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

module.exports = router;
