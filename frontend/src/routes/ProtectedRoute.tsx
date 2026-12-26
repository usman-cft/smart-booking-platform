import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

// Screens inside this route need a login. Visitors are sent to /login.
export default function ProtectedRoute() {
  const { token } = useAuth();

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
