const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Lesson = sequelize.define("Lesson", {
  lesson_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  duration_min: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },

  course_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
});

module.exports = Lesson;
