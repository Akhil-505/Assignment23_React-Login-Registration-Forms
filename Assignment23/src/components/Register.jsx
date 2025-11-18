import React, { useState, useEffect } from "react";

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [success, setSuccess] = useState("");

  const emailPattern = /\S+@\S+\.\S+/;

  // Handle field change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation check
  useEffect(() => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!emailPattern.test(form.email))
      newErrors.email = "Enter a valid email";

    if (!form.password.trim())
      newErrors.password = "Password cannot be empty";

    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValid) return;

    setSuccess("Registration Successful!");
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Registration</h2>

      <label>Name:</label>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <label>Email:</label>
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label>Password:</label>
      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <p className="error">{errors.password}</p>}

      <label>Confirm Password:</label>
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
      />
      {errors.confirmPassword && (
        <p className="error">{errors.confirmPassword}</p>
      )}

      <button type="submit" disabled={!isValid}>
        Register
      </button>

      {success && <p className="success">{success}</p>}
    </form>
  );
}
