const express = require("express");
const router = express.router();

const auth = require("../middleware/auth")

const {addTodo, getTodos, deleteTodo, updateTodo} = require("../controllers/todo.controller");

router.use(auth);

router.get("/",getTodos)
router.post("/",addtTodo)
router.put("/",updateTodo)
router.delete("/",deleteTodo)

module.exports = router;