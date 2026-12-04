import app from "./app";

const port = 5000;

const initServer = async () => {
  try {
    app.listen(port, () => {
      console.log(`LegalEase Application Server is Running. 🔥`);
    });
  } catch (error) {
    console.log(error);
  }
};

initServer();
