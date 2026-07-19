import express from "express";
import morgan from "morgan";

import routes from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/v1", routes);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date(),
  });
});

app.use(errorHandler);

export default app;
