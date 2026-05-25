const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./db/connect");
const routes = require("./routes/routes");

app.use(express.static("public"));
app.use(express.json());

app.use("/api/v1/tasks", routes);

const port = 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("connected");
    app.listen(port, () => {
      console.log(`Server listening on port: ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
