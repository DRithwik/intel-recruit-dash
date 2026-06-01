// Lightweight client-side "auth" for demo purposes (no backend).
const KEY = "smarthire_user";

export type DemoUser = { name: string; email: string; role: string };

export const DEFAULT_USER: DemoUser = {
  name: "Riya Mehta",
  email: "riya@smarthire.ai",
  role: "Recruiter Lead",
};

export function getUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function signIn(email: string): DemoUser {
  const name =
    email
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) || DEFAULT_USER.name;
  const user: DemoUser = { name, email, role: DEFAULT_USER.role };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function signOut() {
  localStorage.removeItem(KEY);
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
