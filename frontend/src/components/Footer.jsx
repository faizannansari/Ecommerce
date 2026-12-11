import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#09090b",
        borderTop: "1px solid rgba(255, 255, 255, 0.5)",
        padding: "40px 20px",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          maxWidth: "1200px",
          margin: "0 auto",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div>
          <h3 style={{ color: "#f97316", marginBottom: "10px" }}>ShopNest</h3>
          <p style={{ color: "#a1a1aa", fontSize: "0.9rem" }}>
            premium E-commerce plateform
          </p>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/about" style={{ color: "#a1a1aa", fontSize: "0.9rem" }}>
            About us
          </Link>
          <Link to="/return" style={{ color: "#a1a1aa", fontSize: "0.9rem" }}>
            Return policy
          </Link>
          <Link to="/disclaimer" style={{ color: "#a1a1aa", fontSize: "0.9rem" }}>
            Privacy Policy
          </Link>
        </div>
      </div>

      <div style={{ color: "#a1a1aa", fontSize: "0.9rem", textAlign: "center", marginTop: "20px" }}>
        &copy; {new Date().getFullYear()} ShopNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;