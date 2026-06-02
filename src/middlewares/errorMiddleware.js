const { errorResponse } = require("../utils/responseHandler");

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  console.error({
    message: err.message,
    stack: err.stack,
  });

  return errorResponse(res, err.message || "Internal Server Error", statusCode);
};

module.exports = errorMiddleware;
