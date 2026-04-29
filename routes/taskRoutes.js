const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/taskController");

router.get("/", ctrl.getTasks);
router.post("/add", ctrl.addTask);
router.post("/toggle/:id", ctrl.toggleTask);
router.delete("/delete/:id", ctrl.deleteTask);
router.post("/edit/:id", ctrl.updateTask);
module.exports = router;