import React from "react";
import { styles } from "./StyleProvider";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED":
        return "#16A34A";
      case "IN_PROGRESS":
        return "#F59E0B";
      case "PENDING":
        return "#6B7280";
      default:
        return "#6B7280";
    }
  };

  return (
    <div style={styles.card}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
        <div>
          <h3 style={{ margin: "0 0 5px 0", color: "#1F2937" }}>
            {task.title}
          </h3>
          {task.user && (
            <p style={{ margin: "0", fontSize: "12px", color: "#6B7280" }}>
              by {task.user.name}
            </p>
          )}
        </div>
        <span
          style={{
            display: "inline-block",
            background: getStatusColor(task.status),
            color: "white",
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "12px",
            fontWeight: "500",
          }}
        >
          {task.status}
        </span>
      </div>

      {task.description && (
        <p style={{ margin: "10px 0", color: "#4B5563", fontSize: "14px" }}>
          {task.description}
        </p>
      )}

      <div style={{ marginTop: "15px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          style={{
            ...styles.input,
            flex: "1",
            minWidth: "120px",
            margin: "0",
            marginBottom: "0",
          }}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <button
          onClick={() => onEdit(task)}
          style={{
            ...styles.button,
            ...styles.primaryButton,
          }}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          style={{
            ...styles.button,
            ...styles.dangerButton,
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
