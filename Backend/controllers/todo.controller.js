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

const deleteTodo = async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        msg: "Todo Cannot found",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Todo deleted Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, msg: err.message });
  }
};

const updateTodo = async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id, User: req.user.id },
      req.body,
      {
        new: true,
      },
    );
    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        msg: "Todo Cannot found",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Todo Updated Successfully",
      data: updatedTodo,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, msg: err.message });
  }
};

module.exports = { getTodos, addTodo, deleteTodo, updateTodo };
