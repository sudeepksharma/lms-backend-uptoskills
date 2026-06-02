const express = require("express");

const router = express.Router();

const lessonController = require("./lesson.controller");

const validateMiddleware = require("../../middlewares/validateMiddleware");

const {
  createLessonValidator,
  updateLessonValidator,
} = require("./lesson.validator");

//get all lessons
router.get("/", lessonController.getLessons);

//create lesson
router.post(
  "/",
  createLessonValidator,
  validateMiddleware,
  lessonController.createLesson,
);

//get lessons by course id
router.get("/course/:courseId", lessonController.getLessonsByCourseId);

//get lesson by id
router.get("/:id", lessonController.getLessonById);

//update lesson by id
router.put(
  "/:id",
  updateLessonValidator,
  validateMiddleware,
  lessonController.updateLesson,
);

//delete lesson by id
router.delete("/:id", lessonController.deleteLesson);

module.exports = router;