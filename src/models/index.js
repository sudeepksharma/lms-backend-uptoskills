const Course = require("./course");
const Lesson = require("./lesson");

// Define associations
Course.hasMany(Lesson, {
  foreignKey: "course_id",
  as: "lessons",
  onDelete: "CASCADE",
});

Lesson.belongsTo(Course, {
  foreignKey: "course_id",
  as: "course",
});

module.exports = { Course, Lesson };
