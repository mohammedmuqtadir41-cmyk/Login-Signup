const Todo = require("../models/todo.model");

const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ User: req.user.id });
    res.status(200).json({ success: true, data: todos });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, msg: err.message });
  }
};

const addTodo = async (req, res) => {
  try {
    console.log("Controller reached");
    console.log("req.user", req.user);
    console.log("req.body", req.body);
    const { title, description, priority } = req.body;

    const todos = await Todo.create({
      title,
      description,
      priority,
      User: req.user.id,
    });
    res.status(201).json({ success: true, data: todos });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

module.exports = { getTodos, addTodo };
