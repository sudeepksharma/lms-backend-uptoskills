const pool = require("../../config/db");

const getLessons = async () => {
  const result = await pool.query("SELECT * FROM lessons");
  return result.rows;
};

const createLesson = async (lessonData) => {
  const { course_id, title, content, order_index, duration_min } = lessonData;

  const query = `INSERT INTO lessons (course_id, title, content, order_index, duration_min) VALUES($1, $2, $3, $4, $5) RETURNING *`;

  const values = [course_id, title, content, order_index, duration_min];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const getLessonById = async (id) => {
  const result = await pool.query("SELECT * FROM lessons WHERE id = $1", [id]);
  return result.rows[0];
};

const updateLesson = async (id, lessonData) => {
  const { title, content, order_index, duration_min } = lessonData;

  const query = `UPDATE lessons SET title = $1, content = $2, order_index = $3, duration_min = $4 WHERE id = $5 RETURNING *`;

  const values = [title, content, order_index, duration_min, id];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const deleteLesson = async (id) => {
  const result = await pool.query(
    `DELETE FROM lessons WHERE id = $1 RETURNING *`,
    [id],
  );

  return result.rows[0];
};

const getLessonsByCourseId = async (courseId) => {
  const result = await pool.query(
    `SELECT * FROM lessons WHERE course_id = $1 ORDER BY order_index ASC`,
    [courseId],
  );
  return result.rows;
};

const checkCourseExists = async (courseId) => {
  const result = await pool.query(`SELECT 1 FROM courses WHERE id = $1`, [
    courseId,
  ]);

  return result.rows[0];
};

const checkLessonOrderExists = async (courseId, orderIndex) => {
  const result = await pool.query(
    `SELECT 1 FROM lessons WHERE course_id = $1 AND order_index = $2`,
    [courseId, orderIndex],
  );
  return result.rows[0];
};

const checkLessonOrderExistsForUpdate = async (
  courseId,
  orderIndex,
  lessonId,
) => {
  const result = await pool.query(
    `SELECT 1 FROM lessons WHERE course_id = $1 AND order_index = $2 AND id != $3`,
    [courseId, orderIndex, lessonId],
  );

  return result.rows[0];
};

module.exports = {
  getLessons,
  createLesson,
  getLessonById,
  updateLesson,
  deleteLesson,
  getLessonsByCourseId,
  checkLessonOrderExists,
  checkCourseExists,
  checkLessonOrderExistsForUpdate,
};
