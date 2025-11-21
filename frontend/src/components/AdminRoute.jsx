import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { auth } = useAuth();

  // if no token, redirect to login
  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  // if not admin, redirect to dashboard
  if (auth?.user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

