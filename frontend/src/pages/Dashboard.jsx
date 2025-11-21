import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../stylesheets/Dashboard.css";


export default function Dashboard() {
  const { auth } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setMsg("Failed to load tasks.");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/tasks", { title, description });
      setTitle("");
      setDescription("");
      setMsg("Task created.");
      loadTasks();
    } catch {
      setMsg("Failed to create task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      loadTasks();
    } catch {
      setMsg("Failed to delete.");
    }
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p className="welcome">Hello, {auth?.user?.name}</p>
        </div>
      </header>

      <div className="panel task-input-panel">
        <h3>Add a Task</h3>
        <form onSubmit={createTask}>
          <input
            className="input-field"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="input-field"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            Create Task
          </button>
        </form>
        <p className={`message ${msg ? "error" : ""}`}>{msg}</p>
      </div>

      <div className="panel task-list-panel">
        <h3>Your Tasks</h3>
        {tasks.length === 0 ? (
          <p className="empty">No tasks yet</p>
        ) : (
          <ul className="task-list">
            {tasks.map((t) => (
              <li key={t._id} className="task-item">
                <div>
                  <strong>{t.title}</strong>
                  {t.description && <p className="desc">{t.description}</p>}
                </div>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteTask(t._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
