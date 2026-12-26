import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

// Login and register are only for people who are NOT logged in yet.
// Someone already logged in is sent to the home screen.
export default function GuestRoute() {
  const { token } = useAuth();

  return token ? <Navigate to="/" replace /> : <Outlet />;
}
