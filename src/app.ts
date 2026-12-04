import express from "express";

const app = express();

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
export default app;
