const lessonService = require("./lesson.service");

const { successResponse } = require("../../utils/responseHandler");

//Get all lessons
const getLessons = async (req, res, next) => {
  try {
    const result = await lessonService.getLessons();

    return successResponse(res, result, "Lessons fetched successfully");
  } catch (error) {
    next(error);
  }
};

//Create a new lesson
const createLesson = async (req, res, next) => {
  try {
    const result = await lessonService.createLesson(req.body);

    return successResponse(res, result, "Lesson created successfully", 201);
  } catch (error) {
    next(error);
  }
};

//Get lesson by id
const getLessonById = async (req, res, next) => {
  try {
    const result = await lessonService.getLessonById(req.params.id);

    return successResponse(res, result, "Lesson fetched successfully");
  } catch (error) {
    next(error);
  }
};

//Update a lesson
const updateLesson = async (req, res, next) => {
  try {
    const result = await lessonService.updateLesson(req.params.id, req.body);

    return successResponse(res, result, "Lesson updated successfully");
  } catch (error) {
    next(error);
  }
};

//Delete a lesson
const deleteLesson = async (req, res, next) => {
  try {
    const result = await lessonService.deleteLesson(req.params.id);

    return successResponse(res, result, "Lesson deleted successfully");
  } catch (error) {
    next(error);
  }
};

//Get lessons by course id
const getLessonsByCourseId = async (req, res, next) => {
  try {
    const result = await lessonService.getLessonsByCourseId(
      req.params.courseId,
    );

    return successResponse(res, result, "Lessons fetched successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLessons,
  createLesson,
  getLessonById,
  updateLesson,
  deleteLesson,
  getLessonsByCourseId,
};
