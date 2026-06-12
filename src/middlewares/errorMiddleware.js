const { errorResponse } = require("../utils/responseHandler");

const errorMiddleware = (err, req, res, next) => {
  console.error(err);
  return errorResponse(res, err.message || "Server Error", 500);
};

module.exports = errorMiddleware;
