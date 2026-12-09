import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Pages inside this route need a signed-in user, otherwise go to /login.
export default function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
