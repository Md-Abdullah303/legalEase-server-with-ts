import express from "express";

const app = express();
const port = 5000;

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

app.listen(port, () => {
  console.log(`LegalEase Application Server is Running. 🔥`);
});
