import React from 'react'
import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children }) {
  const token = localStorage.getItem("token");
  // using ternary operator and render conditionally
  return token ? children : <Navigate to="/" />
}

export default ProtectedRoutes