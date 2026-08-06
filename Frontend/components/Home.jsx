import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const Home = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [editText, setEditText] = useState("");

  const authHeaders = {
    headers: {
      token: localStorage.getItem("token"),
    },
  };

  async function fetchProfile() {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/profile", {
        headers: {
          token: token,
        },
      });

      console.log(response.data);

      setProfile(response.data.data);
    } catch (err) {
      console.log(err);
      localStorage.removeItem("token");
      navigate("/login");
    }
  }

  function handleLogout() {
    console.log("log out called");
    localStorage.removeItem("token");
    navigate("/login");
  }

  const fetchTodos = async () => {
    console.log("fetch btn clicked");
    try {
      const response = await axios.get(
        "http://localhost:5000/api/todos",
        authHeaders,
      );
      setTodos(response.data.data);
      console.log(todos);
    } catch (err) {
      console.log(err);
    }
  };

  const handleTodo = async (e) => {
    e.preventDefault();
    // const {title, priority, description} = req.body;
    try {
      const response = await axios.post(
        "http://localhost:5000/api/todos",
        { title, priority, description },
        authHeaders,
      );
      setTodos((prevTodos) => [response.data.data, ...prevTodos]);
      setTitle("");
      setDescription("");
      setPriority("medium");
      // console.log(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    // e.preventDefault();
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/todos/${id}`,
        authHeaders,
      );
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.title);
  };

  const saveTodo = async (id) => {
    try {
      const updatedTodo = {
        title: editText,
      };
      const response = await axios.put(
        `http://localhost:5000/api/todos/${id}`,
        updatedTodo,
        authHeaders,
      );
      setTodos(
        todos.map((todo) => (todo._id === id ? response.data.data : todo)),
      );
      setEditingId(null);
      setEditText("");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    // console.log("use effect running");
    fetchProfile();
    fetchTodos();
  }, []);

  return (
    <div className="container">
      <div className="card wide">
        <div className="home-header">
          <div>
            <h1>Home</h1>
            {profile ? (
              <div>
                <h3>{profile.username}</h3>
                <p className="subtitle">{profile.email}</p>
              </div>
            ) : (
              <p>Loading...</p>
            )}
          </div>

          <div>
            <button className="logout-btn" onClick={handleLogout}>
              {" "}
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <form className="form" onSubmit={handleTodo}>
          <label>Title</label>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Description</label>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Priority</label>
          <select
            className="priority-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>

          <button type="submit">Add Todo</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 && <p className="subtitle">No todos yet.</p>}
          {todos.map((todo) => (
            <div className="todo-item" key={todo._id}>
              <div className="todo-content">
                {editingId === todo._id ? (
                  <input
                    className="edit-input"
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <h4>{todo.title}</h4>
                )}
                <p className="subtitle">{todo.description}</p>
                <span className={`priority ${todo.priority}`}>
                  {todo.priority}
                </span>
              </div>

              <div className="todo-actions">
                <button
                  className="delete"
                  disabled={editingId === todo._id}
                  onClick={() => deleteTodo(todo._id)}
                >
                  <FaTrash />
                  Delete
                </button>
                {editingId === todo._id ? (
                  <button className="save" onClick={() => saveTodo(todo._id)}>
                    <FaCheck />
                    Save
                  </button>
                ) : (
                  <button className="complete" onClick={() => handleEdit(todo)}>
                    <FaEdit />
                    Update
                  </button>
                )}
                <button
                  className="cancel"
                  onClick={() => {
                    setEditingId(null);
                    setEditText("");
                  }}
                >
                  <IoClose />
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
