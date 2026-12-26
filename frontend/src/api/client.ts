const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

type Method = "GET" | "POST" | "DELETE";

// An error that also remembers the HTTP status (401, 404, ...).
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// One function that talks to the backend. All the helpers below use it.
async function request<T>(
  method: Method,
  path: string,
  body?: unknown,
  token?: string | null,
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch only throws when the server cannot be reached at all
    throw new ApiError("Cannot reach the server. Is the backend running?", 0);
  }

  const data = await response.json();

  if (!response.ok) {
    // For bad input the backend also sends a list of problems; show the first one
    const message = data.errors?.[0]?.message ?? data.message;
    throw new ApiError(message ?? "Something went wrong", response.status);
  }

  return data as T;
}

export function apiGet<T>(path: string, token?: string | null) {
  return request<T>("GET", path, undefined, token);
}

export function apiPost<T>(path: string, body?: unknown, token?: string | null) {
  return request<T>("POST", path, body, token);
}

export function apiDelete<T>(path: string, token?: string | null) {
  return request<T>("DELETE", path, undefined, token);
}
