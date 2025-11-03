import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  console.log("ProtectedRoute rendered");
  const token = localStorage.getItem("authToken");

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}

export default ProtectedRoute;
