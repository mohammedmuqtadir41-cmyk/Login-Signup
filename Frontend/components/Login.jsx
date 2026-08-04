import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    const newErrors = {
      email: "",
      password: "",
    };

    // Email Validation
    if (!email) {
      newErrors.email = "Please enter your email.";
    } else if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email.";
    }

    // Password Validation
    if (!password) {
      newErrors.password = "Please enter your password.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(newErrors);

    if (newErrors.email || newErrors.password) {
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      // console.log("Response:", data);
      // console.log("Token:", data.token);
      // console.log("Response OK:", response.ok);

      if (!response.ok) {
        alert(data.msg);
        return;
      } else {
        localStorage.setItem("token", data.token);
        // console.log("saving token....")
        // console.log("Stored Token:", localStorage.getItem("token"));
        alert("Login Successful");
        navigate("/home");
      }

      setEmail("");
      setPassword("");

      setErrors({
        email: "",
        password: "",
      });

      // Later we'll change this to navigate("/dashboard")
      // navigate("/");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="card">
      <h1>Welcome Back</h1>

      <p className="subtitle">Login to your account</p>

      <form className="form" onSubmit={handleLogin}>
        <label>Email</label>

        <input
          type="email"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {errors.email && <p className="error">{errors.email}</p>}

        <label>Password</label>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span className="eye" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Login</button>
      </form>

      <p className="bottom-text">
        Don't have an account?{" "}
        <span onClick={() => navigate("/signup")}>Sign Up</span>
      </p>

      <p className="bottom-text">
        <span onClick={() => navigate("/forgot")}>Forgot Password?</span>
      </p>
    </div>
  );
}

export default Login;
