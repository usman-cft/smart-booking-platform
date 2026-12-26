import { Navigate, Route, Routes } from "react-router";
import CreateEventPage from "../pages/CreateEventPage";
import EventsPage from "../pages/EventsPage";
import LoginPage from "../pages/LoginPage";
import MyEventsPage from "../pages/MyEventsPage";
import RegisterPage from "../pages/RegisterPage";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";

// The map of the app: which address shows which screen.
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<EventsPage />} />
        <Route path="/mine" element={<MyEventsPage />} />
        <Route path="/create" element={<CreateEventPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
