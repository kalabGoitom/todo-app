const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.json());

app.get("/api/v1/tasks", (req, res) => {
  res.send("hello world");
});

app.get("/api/v1/tasks/:id", (req, res) => {
  res.send("getting single element");
});

app.post("/api/v1/tasks", (req, res) => {
  res.send("postin ....");
});

app.patch("/api/v1/tasks/:id", (req, res) => {
  res.send("updationg.....");
});

app.delete("/api/v1/tasks/:id", (req, res) => {
  res.send("deleting....");
});

const port = 3000;

app.listen(port, () => {
  console.log(`Server listening on port: ${port}`);
});
