const express = require("express");
const router = express.router();

const auth = require("../middleware/auth")
const todoController = require("../controllers/todo.controller.js")

router.get("/profile", todoController )