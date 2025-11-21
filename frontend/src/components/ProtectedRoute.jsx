import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { auth } = useAuth();

  // if no token, redirect to login
  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
