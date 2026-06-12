const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Course = sequelize.define("Course", {
  course_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
  },

  category: {
    type: DataTypes.STRING,
    defaultValue: "Programming",
  },

  level: {
    type: DataTypes.STRING,
    defaultValue: "Beginner",
  },

  cover_url: {
    type: DataTypes.STRING,
  },

  mentor_id: {
    type: DataTypes.UUID,
  },

  enrolled_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
});

module.exports = Course;
