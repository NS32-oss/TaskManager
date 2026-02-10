import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { styles } from "../components/StyleProvider";
import Header from "../components/Header";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await authAPI.login(formData);
      const { user, token } = response.data.data;
      login(user, token);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  // Demo credentials
  const useDemoCredentials = () => {
    setFormData({
      email: "user@example.com",
      password: "password123",
    });
  };

  return (
    <>
      <Header />
      <div style={styles.pageContainer}>
        <div style={styles.container}>
          <div
            style={{
              maxWidth: "400px",
              margin: "50px auto",
              ...styles.card,
            }}
          >
            <h2 style={{ textAlign: "center", marginTop: "0", color: "#1F2937" }}>
              Login to Your Account
            </h2>

            {error && <div style={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit}>
              <div>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  style={styles.input}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  style={styles.input}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  ...styles.button,
                  ...styles.primaryButton,
                  width: "100%",
                  marginTop: "10px",
                  opacity: loading ? 0.6 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <button
              onClick={useDemoCredentials}
              style={{
                ...styles.button,
                ...styles.secondaryButton,
                width: "100%",
                marginTop: "10px",
              }}
            >
              Use Demo Credentials
            </button>

            <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
              Don't have an account?{" "}
              <a
                href="/register"
                style={{
                  color: "#2563EB",
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                Register here
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
