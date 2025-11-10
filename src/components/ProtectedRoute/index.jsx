import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProtectedRoute({ children, requireAdmin = false }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!token) navigate("/login");
  }, [navigate, requireAdmin, token, user?.role]);

  if (!token) {
    return null;
  }
  if (requireAdmin && user?.role !== "admin") {
    return (
      <div>Forbidden: You don&apos;t have permission to access this page.</div>
    );
  }
  return children;
}

export default ProtectedRoute;
