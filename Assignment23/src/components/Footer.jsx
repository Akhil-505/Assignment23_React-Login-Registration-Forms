import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 My React App</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#ddd",
    padding: "10px",
    textAlign: "center",
    marginTop: "20px",
  },
};
