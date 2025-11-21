import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import "./stylesheets/Global.css";
import "./stylesheets/Home.css";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <nav className="app-nav">
        <div className="nav-inner">
          <Link to="/" className="nav-link">Home</Link>
          {auth?.user ? (
            <>
              <Link to="/dashboard" className="nav-link">My Tasks</Link>
              {auth.user.role === "admin" && (
                <Link to="/admin" className="nav-link">Admin</Link>
              )}
              <button onClick={handleLogout} className="nav-link btn-logout-nav">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              auth?.user ? (
                <div className="home-hero">
                  <h1>Hi {auth.user.name}</h1>
                  <p className="lead">Welcome to Task Manager</p>
                  <div className="home-cta">
                    <Link to="/dashboard" className="btn primary">My Tasks</Link>
                  </div>
                </div>
              ) : (
                <div className="home-hero">
                  <h1>Welcome to the Task Manager App</h1>
                  <div className="home-cta">
                    <Link to="/register" className="btn primary">Get Started</Link>
                    <Link to="/login" className="btn ghost">Sign In</Link>
                  </div>
                </div>
              )
            }
          />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
