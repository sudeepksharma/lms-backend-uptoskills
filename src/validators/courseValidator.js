const { body } = require("express-validator");

const createCourseValidator = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").optional(),
];

module.exports = { createCourseValidator };
