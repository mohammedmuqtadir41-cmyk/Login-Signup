import axios from "axios";
import React, { useState } from "react";

const Home = () => {
  const [profile, setProfile] = useState(null);

  async function fetchProfile() {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:5000/api/profile", {
        headers: {
          authorization: token,
        },
      });

      console.log(response.data);

      setProfile(response.data.data);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <h1>Home Page</h1>

      <button onClick={fetchProfile}>Fetch Profile</button>

      {profile && (
        <div>
          <h2>{profile.username}</h2>
          <p>{profile.email}</p>
        </div>
      )}
    </div>
  );
};

export default Home;
