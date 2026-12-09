import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Only lets the given role through, everyone else goes back to the dashboard
export default function RequireRole({ role }) {
  const { user } = useAuth();
  return user?.role === role ? <Outlet /> : <Navigate to="/dashboard" replace />;
}
