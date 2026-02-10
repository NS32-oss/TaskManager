import React from "react";

export const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  pageContainer: {
    minHeight: "100vh",
    background: "#F8FAFC",
    padding: "20px 0",
  },
  card: {
    background: "white",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
  primaryButton: {
    background: "#2563EB",
    color: "white",
  },
  secondaryButton: {
    background: "#E5E7EB",
    color: "#1F2937",
  },
  dangerButton: {
    background: "#DC2626",
    color: "white",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #E5E7EB",
    fontSize: "14px",
    boxSizing: "border-box",
    marginBottom: "10px",
  },
  form: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#1F2937",
  },
  error: {
    background: "#FEE2E2",
    color: "#991B1B",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "15px",
    fontSize: "14px",
  },
  success: {
    background: "#DCFCE7",
    color: "#166534",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "15px",
    fontSize: "14px",
  },
  header: {
    background: "#2563EB",
    color: "white",
    padding: "20px 0",
    marginBottom: "30px",
  },
  headerContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    margin: "0",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
};

const StyleProvider = ({ children }) => {
  return children;
};

export default StyleProvider;
