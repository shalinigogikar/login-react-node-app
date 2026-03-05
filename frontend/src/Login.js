import React, { useState, useEffect } from "react";
import axios from "axios";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  // Load remembered username when page loads
  useEffect(() => {
    const savedUser = localStorage.getItem("rememberedUser");
    if (savedUser) {
      setUsername(savedUser);
      setRemember(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/login",
        { username, password }
      );

      if (response.status === 200) {

        localStorage.setItem("username", username);

        if (remember) {
          localStorage.setItem("rememberedUser", username);
        } else {
          localStorage.removeItem("rememberedUser");
        }

        window.location.href = "/welcome";
      }

    } catch (err) {
      setError("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">

      <h2>Login Page</h2>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <br/><br/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <label>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e)=>setRemember(e.target.checked)}
          />
          Remember Username
        </label>

        <br/><br/>

        <button type="submit">Login</button>

      </form>

      {error && <p style={{color:"red"}}>{error}</p>}

    </div>
  );
}

export default Login;