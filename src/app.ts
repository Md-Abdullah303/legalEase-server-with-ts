import express from "express";
import cors from "cors";
import { routerHandler } from "./routes/route";
import { globalErrorHandler } from "./middleware/errorHandler";

const app = express();

//* Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LegalEase Application Server is Running. 🔥",
    author: "Mohammad Abdullah",
    developing: true,
    version: "v1",
    timestamp: new Date().toTimeString(),
  });
});

// All routes
app.use("/", routerHandler);
app.use(globalErrorHandler);

export default app;
