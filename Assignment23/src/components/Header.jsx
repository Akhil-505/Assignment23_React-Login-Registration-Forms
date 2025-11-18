import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <h2>My React App</h2>

      <nav style={styles.nav}>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    background: "#4f46e5",
    padding: "15px",
    color: "white",
    textAlign: "center",
  },
  nav: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    background: "#3b36c8",
    padding: "8px 16px",
    borderRadius: "6px",
  }
};
