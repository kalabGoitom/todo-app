const {
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
  createTask,
} = require("../controllers/controllers");

const express = require("express");
const router = express.Router();

router.route("/").get(getAllTasks).post(createTask);
router.route("/:id").get(getSingleTask).patch(updateTask).delete(deleteTask);

module.exports = router;
