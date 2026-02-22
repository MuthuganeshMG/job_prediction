import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // ❌ If NOT logged in → go to login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ✅ If logged in → allow navigation
  return children;
};

export default ProtectedRoute;
