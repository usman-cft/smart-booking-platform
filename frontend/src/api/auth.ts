import type { LoginResponse, User } from "../types/auth";
import { apiPost } from "./client";

export function login(email: string, password: string) {
  return apiPost<LoginResponse>("/events/login", { email, password });
}

export function register(name: string, email: string, password: string) {
  return apiPost<User>("/events/register", { name, email, password });
}
