const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth")

const {getTodos, addTodo, deleteTodo, updateTodo} = require("../controllers/todo.controller");

router.use(auth);

router.get("/",getTodos);
router.post("/",addTodo)
router.put("/:id",updateTodo)
router.delete("/:id",deleteTodo)

module.exports = router;