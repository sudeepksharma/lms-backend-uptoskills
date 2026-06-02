const express = require("express");

const app = express();

app.use(express.json());

//routes
const lessonRoutes = require("./src/modules/lesson/lesson.routes");

app.use("/api/lessons", lessonRoutes);

//middlewares
const errorMiddleware = require("./src/middlewares/errorMiddleware");

app.use(errorMiddleware);

module.exports = app;