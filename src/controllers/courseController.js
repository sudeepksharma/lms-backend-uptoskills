const { Course, Lesson } = require("../models");
const { successResponse, errorResponse } = require("../utils/responseHandler");

const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    return successResponse(res, course, "Course created");
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: [{ model: Lesson, as: "lessons" }],
    });

    return successResponse(res, courses);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: [{ model: Lesson, as: "lessons" }],
    });

    if (!course) return errorResponse(res, "Course not found", 404);

    return successResponse(res, course);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. find course
    const course = await Course.findOne({
      where: { course_id: id },
    });

    // 2. not found check
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // 3. update course fields
    await course.update(req.body);

    // 4. return updated course
    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (err) {
    console.error("Update course error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE /courses/:id
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findOne({
      where: { course_id: id },
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // STEP 1: delete all lessons under this course
    await Lesson.destroy({
      where: { course_id: id },
    });

    // STEP 2: delete course
    await course.destroy();

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (err) {
    console.error("Delete course error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse };
