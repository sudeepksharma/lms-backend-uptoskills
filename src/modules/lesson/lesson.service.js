const lessonRepository = require("./lesson.repository");

//Get all lessons
const getLessons = async () => {
  return await lessonRepository.getLessons();
};

//Get lesson by id
const getLessonById = async (id) => {
  const lesson = await lessonRepository.getLessonById(id);

  if (!lesson) {
    const error = new Error("Lesson not found");
    error.statusCode = 404;
    throw error;
  }
  return lesson;
};

//Create a new lesson
const createLesson = async (lessonData) => {
  const course = await lessonRepository.checkCourseExists(lessonData.course_id);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  const existingLesson = await lessonRepository.checkLessonOrderExists(
    lessonData.course_id,
    lessonData.order_index,
  );

  if (existingLesson) {
    const error = new Error(
      `Lesson order no ${lessonData.order_index} already exists in this course`,
    );

    error.statusCode = 400;
    throw error;
  }

  const lesson = await lessonRepository.createLesson(lessonData);

  return lesson;
};

//Update a lesson
const updateLesson = async (id, lessonData) => {
  const existingLesson = await lessonRepository.getLessonById(id);

  if (!existingLesson) {
    const error = new Error("Lesson not found");
    error.statusCode = 404;
    throw error;
  }

  const duplicateOrder = await lessonRepository.checkLessonOrderExistsForUpdate(
    existingLesson.course_id,
    lessonData.order_index,
    id,
  );

  if (duplicateOrder) {
    const error = new Error(
      `Lesson order no ${lessonData.order_index} already exists in this course`,
    );

    error.statusCode = 400;
    throw error;
  }

  const updatedLesson = await lessonRepository.updateLesson(id, lessonData);

  return updatedLesson;
};

//Delete a lesson
const deleteLesson = async (id) => {
  const existingLesson = await lessonRepository.getLessonById(id);

  if (!existingLesson) {
    const error = new Error("Lesson not found");
    error.statusCode = 404;
    throw error;
  }

  const deletedLesson = await lessonRepository.deleteLesson(id);

  return deletedLesson;
};

//Get lessons by course id
const getLessonsByCourseId = async (courseId) => {
  const course = await lessonRepository.checkCourseExists(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  const lessons = await lessonRepository.getLessonsByCourseId(courseId);

  return lessons;
};

module.exports = {
  getLessons,
  createLesson,
  getLessonById,
  updateLesson,
  deleteLesson,
  getLessonsByCourseId,
};
