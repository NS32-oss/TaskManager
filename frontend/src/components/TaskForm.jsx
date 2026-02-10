import React, { useState } from "react";
import { styles } from "./StyleProvider";

const TaskForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState(
    initialData || {
      title: "",
      description: "",
      status: "PENDING",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div>
        <label style={styles.label}>Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          style={styles.input}
          required
        />
      </div>

      <div>
        <label style={styles.label}>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter task description"
          style={{
            ...styles.input,
            minHeight: "100px",
            resize: "vertical",
          }}
        />
      </div>

      <div>
        <label style={styles.label}>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          ...styles.button,
          ...styles.primaryButton,
          width: "100%",
          opacity: loading ? 0.6 : 1,
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
};

export default TaskForm;
