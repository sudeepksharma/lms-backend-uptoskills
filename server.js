require("dotenv").config();

const express = require("express");
const cors = require("cors");

require("./src/models");

const { connectDB, sequelize } = require("./src/config/db");

const courseRoutes = require("./src/routes/courseRoutes");
const lessonRoutes = require("./src/routes/lessonRoutes");

const errorMiddleware = require("./src/middlewares/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/courses", courseRoutes);
app.use("/api/lessons", lessonRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });

    console.log("✅ Database synced");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(err);
  }
};

start();
