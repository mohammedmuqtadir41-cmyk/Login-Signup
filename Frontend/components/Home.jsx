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

  async function fetchProfile() {
    console.log("fetch called");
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

  // async function fetchTodos() {
  //   try {
  //     const response = await axios.get(
  //       "http://localhost:1234/api/todo",
  //       authHeader,
  //     );
  //     setTodos([response.data.data, ...Todos]);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // }

  const handleTodo = async (e) => {
    e.preventDefault();
    // const {title, priority, description} = req.body;
    try {
      const authHeaders = {
        headers: {
          token: localStorage.getItem("token"),
        },
      };

      const response = await axios.post(
        "http://localhost:5000/api/todos",
        { title, priority, description },
        authHeaders,
      );
      console.log(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // console.log("use effect running");
    fetchProfile();
    // fetchTodos();
  }, []);

  return (
    <div>
      <h1>Home Page</h1>
      {/* <button onClick={fetchProfile}>Fetch Profile</button> */}
      {profile ? (
        <div>
          <h2>{profile.username}</h2>
          <p>{profile.email}</p>
        </div>
      ) : (
        <p>Loading......</p>
      )}
      {/* <h3>Your todos</h3>
      <todoList todos = {todos} /> */}
      <button onClick={handleLogout}> Log Out</button>

      <form onSubmit={handleTodo}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /> <br />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /> <br />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <br /> <br />
        <button>Add Todo</button>
      </form>
    </div>
  );
};

export default Home;
