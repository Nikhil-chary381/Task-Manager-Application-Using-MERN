import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../stylesheets/Admin.css";

export default function Admin() {
  const { auth } = useAuth();
  const [usersWithTasks, setUsersWithTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsersWithTasks();
  }, []);

  const loadUsersWithTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/admin/users/tasks");
      setUsersWithTasks(res.data);
    } catch (err) {
      console.error("Admin API Error:", err);
      const errorMessage = err.response?.data?.message || 
                          err.message || 
                          "Failed to load users and tasks";
      setError(errorMessage);
      console.error("Error details:", {
        status: err.response?.status,
        data: err.response?.data,
        message: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <header className="admin-header">
          <h2>Admin Dashboard</h2>
          <p className="admin-subtitle">View all accounts and their tasks</p>
        </header>
        <div className="error-message">
          <strong>Error:</strong> {error}
          <br />
          <div style={{ marginTop: "1rem", padding: "1rem", background: "rgba(0,0,0,0.05)", borderRadius: "8px" }}>
            <strong>Debug Info:</strong>
            <ul style={{ textAlign: "left", marginTop: "0.5rem", listStyle: "none", padding: 0 }}>
              <li>Logged in: {auth?.user ? "Yes" : "No"}</li>
              <li>User Email: {auth?.user?.email || "N/A"}</li>
              <li>User Role: {auth?.user?.role || "N/A"}</li>
              <li>Token: {auth?.token ? "Present" : "Missing"}</li>
            </ul>
          </div>
          <small style={{ marginTop: "1rem", display: "block" }}>
            Please check:
            <ul style={{ textAlign: "left", marginTop: "0.5rem" }}>
              <li>You are logged in as an admin user (role should be "admin")</li>
              <li>Your user role is set to "admin" in the database</li>
              <li>The backend server is running on port 5000</li>
              <li>Check the browser console (F12) for more details</li>
              <li>Try logging out and logging back in</li>
            </ul>
          </small>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h2>Admin Dashboard</h2>
        <p className="admin-subtitle">View all accounts and their tasks</p>
      </header>

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-value">{usersWithTasks.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {usersWithTasks.reduce((sum, user) => sum + user.taskCount, 0)}
          </div>
          <div className="stat-label">Total Tasks</div>
        </div>
      </div>

      <div className="users-container">
        {usersWithTasks.length === 0 ? (
          <div className="empty-state">No users found</div>
        ) : (
          usersWithTasks.map((user) => (
            <div key={user._id} className="user-card">
              <div className="user-header">
                <div className="user-info">
                  <h3 className="user-name">{user.name}</h3>
                  <p className="user-email">{user.email}</p>
                  <span className={`user-role ${user.role}`}>{user.role}</span>
                </div>
                <div className="user-task-count">
                  {user.taskCount} {user.taskCount === 1 ? "Task" : "Tasks"}
                </div>
              </div>

              {user.tasks && user.tasks.length > 0 ? (
                <div className="user-tasks">
                  <h4 className="tasks-title">Tasks:</h4>
                  <ul className="tasks-list">
                    {user.tasks.map((task) => (
                      <li key={task._id} className="task-item">
                        <div className="task-content">
                          <strong className="task-title">{task.title}</strong>
                          {task.description && (
                            <p className="task-description">{task.description}</p>
                          )}
                          <span className="task-date">
                            Created: {new Date(task.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="no-tasks">No tasks yet</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

