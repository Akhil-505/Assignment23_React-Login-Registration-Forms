import React, { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
    const emailPattern = /\S+@\S+\.\S+/;

    if (email.trim() === "" || !emailPattern.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    if (password.trim() === "") {
      alert("Password cannot be empty");
      return;
    }

    alert(`Login Data:
Email: ${email}
Password: ${password}`);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Login</h2>

      <label>Email:</label>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Password:</label>
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  );
}
