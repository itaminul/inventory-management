// src/lib/auth.ts
export interface UserSession {
  username: string;
  role: "ADMIN";
}

const SESSION_KEY = "inventory_static_session";

export function loginStatic(username: string, password: string): boolean {
  if (username.trim().toLowerCase() === "admin" && password === "123456") {
    const session: UserSession = { username: "admin", role: "ADMIN" };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return true;
  }
  return false;
}

export function getSession(): UserSession | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserSession;
  } catch {
    return null;
  }
}

export function logoutStatic(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
