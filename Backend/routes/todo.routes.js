const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth")

const {getTodos, addTodo} = require("../controllers/todo.controller");

router.use(auth);

router.get("/",getTodos);
router.post("/",addTodo)
// router.put("/",updateTodo)
// router.delete("/",deleteTodo)

module.exports = router;