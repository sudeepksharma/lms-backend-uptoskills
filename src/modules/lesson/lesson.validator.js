const { body } = require("express-validator");

const createLessonValidator = [
  body("course_id").isInt().withMessage("course_id must be an integer"),

  body("title").trim().notEmpty().withMessage("title is required"),

  body("content").trim().notEmpty().withMessage("content is required"),

  body("order_index")
    .isInt({ min: 1 })
    .withMessage("order_index must be positive"),

  body("duration_min")
    .isInt({ min: 1 })
    .withMessage("duration_min must be positive"),
];

const updateLessonValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("title cannot be empty"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("content cannot be empty"),

  body("order_index")
    .isInt({ min: 1 })
    .withMessage("order_index must be positive"),

  body("duration_min")
    .isInt({ min: 1 })
    .withMessage("duration_min must be positive"),
];

module.exports = { createLessonValidator, updateLessonValidator };
