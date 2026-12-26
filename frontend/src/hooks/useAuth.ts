import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Gives any screen access to: user, token, login, register and logout.
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return context;
}
