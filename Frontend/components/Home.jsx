import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [todos, setTodos] = useState([]);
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
      console.log(response.data);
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

  const updateTodo = async (id, newTodo) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/todos/${id}`,
        newTodo,
        authHeaders,
      );
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo._id !== id ? todo : response.data.data,
        ),
      );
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
            <button onClick={handleLogout}>Log Out</button>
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
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>

          <button type="submit">Add Todo</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 && <p className="subtitle">No todos yet.</p>}
          {todos.map((todo) => (
            <div className="todo-item" key={todo._id}>
              <div className="todo-content">
                <h4>{todo.title}</h4>
                <p className="subtitle">{todo.description}</p>
                <small>Priority: {todo.priority}</small>
              </div>

              <div className="todo-actions">
                <button className="delete" onClick={() => deleteTodo(todo._id)}>
                  Delete
                </button>
                <button
                  className="complete"
                  onClick={() =>
                    updateTodo(todo._id, { isCompleted: !todo.isCompleted })
                  }
                >
                  {todo.isCompleted ? "Undo" : "Complete"}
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
