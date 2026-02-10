import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { styles } from "./StyleProvider";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.header}>
      <div style={{ ...styles.container, ...styles.headerContent }}>
        <div>
          <h1 style={styles.title}>Task Manager</h1>
        </div>
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: "0", fontSize: "14px" }}>{user.name}</p>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "12px",
                  opacity: "0.9",
                }}
              >
                {user.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              style={{
                ...styles.button,
                ...styles.secondaryButton,
                background: "#1E40AF",
                color: "white",
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
