import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  async function fetchProfile() {
    console.log("fetch called")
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
    console.log("log out called")
    localStorage.removeItem("token");
    navigate('/login')
  }

  useEffect(() => {
    console.log("use effect running")
    fetchProfile();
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

      <button
        onClick={handleLogout}
      >
        {" "}
        Log Out
      </button>
    </div>
  );
};

export default Home;
