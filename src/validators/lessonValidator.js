const { body } = require("express-validator");

const createLessonValidator = [
  body("title").notEmpty().withMessage("Title is required"),
  body("content").notEmpty().withMessage("Content is required"),
  body("course_id").isUUID().notEmpty().withMessage("Course ID is required"),
];

module.exports = { createLessonValidator };
