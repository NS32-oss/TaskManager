import React, { useState, useEffect } from "react";
import { taskAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { styles } from "../components/StyleProvider";
import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const DashboardPage = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await taskAPI.getAllTasks();
      setTasks(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (formData) => {
    try {
      setSubmitLoading(true);
      setError("");
      if (editingTask) {
        await taskAPI.updateTask(editingTask._id, formData);
        setSuccessMessage("Task updated successfully!");
      } else {
        await taskAPI.createTask(formData);
        setSuccessMessage("Task created successfully!");
      }
      setShowForm(false);
      setEditingTask(null);
      fetchTasks();
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save task"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        setError("");
        await taskAPI.deleteTask(taskId);
        setSuccessMessage("Task deleted successfully!");
        fetchTasks();
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to delete task"
        );
      }
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      setError("");
      await taskAPI.updateTask(taskId, { status: newStatus });
      setSuccessMessage("Task status updated!");
      fetchTasks();
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update task"
      );
    }
  };

  return (
    <>
      <Header />
      <div style={styles.pageContainer}>
        <div style={styles.container}>
          <div style={{ marginBottom: "30px" }}>
            <h2 style={{ color: "#1F2937", marginTop: "0" }}>
              Welcome, {user?.name}!
            </h2>
            <p style={{ color: "#6B7280" }}>Manage your tasks efficiently</p>
          </div>

          {error && <div style={styles.error}>{error}</div>}
          {successMessage && (
            <div style={styles.success}>{successMessage}</div>
          )}

          {!showForm && (
            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              style={{
                ...styles.button,
                ...styles.primaryButton,
                marginBottom: "20px",
              }}
            >
              + Create New Task
            </button>
          )}

          {showForm && (
            <div style={styles.card}>
              <h3 style={{ marginTop: "0" }}>
                {editingTask ? "Edit Task" : "Create New Task"}
              </h3>
              <TaskForm
                onSubmit={handleCreateTask}
                initialData={editingTask}
                loading={submitLoading}
              />
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingTask(null);
                }}
                style={{
                  ...styles.button,
                  ...styles.secondaryButton,
                  marginTop: "10px",
                }}
              >
                Cancel
              </button>
            </div>
          )}

          <div>
            <h3 style={{ color: "#1F2937" }}>Your Tasks</h3>
            {loading ? (
              <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
              <div style={styles.card}>
                <p style={{ textAlign: "center", color: "#6B7280" }}>
                  No tasks yet. Create one to get started!
                </p>
              </div>
            ) : (
              <div style={styles.grid}>
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
