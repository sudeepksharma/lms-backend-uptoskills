const { Lesson } = require("../models");
const { successResponse, errorResponse } = require("../utils/responseHandler");

const createLesson = async (req, res) => {
  try {
    const { title, content, duration_min, course_id } = req.body;

    if (!course_id) {
      return errorResponse(res, "course_id is required", 400);
    }
    const lesson = await Lesson.create({
      title,
      content,
      duration_min,
      course_id,
    });

    return successResponse(res, lesson, "Lesson created");
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.findAll();
    return successResponse(res, lessons);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id);

    if (!lesson) {
      return errorResponse(res, "Lesson not found", 404);
    }

    return successResponse(res, lesson);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id);
    if (!lesson) return errorResponse(res, "Not found", 404);

    const { title, content, duration_min } = req.body;

    await lesson.update({ title, content, duration_min });
    
    return successResponse(res, lesson, "Updated");
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id);
    if (!lesson) return errorResponse(res, "Not found", 404);

    await lesson.destroy();
    return successResponse(res, null, "Deleted");
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

module.exports = {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
};
