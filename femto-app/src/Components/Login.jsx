import React, { useState } from "react";

function Login({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("Please register first!");
      return;
    }

    if (
      email === savedUser.email &&
      password === savedUser.password
    ) {
      alert("Login Successful!");

      onLogin(savedUser);
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div>
      <h1>Login Form</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?
        <button type="button" onClick={onGoRegister}>
          Register
        </button>
      </p>
    </div>
  );
}

export default Login;