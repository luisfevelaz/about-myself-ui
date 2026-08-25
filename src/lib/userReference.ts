const STORAGE_KEY = "chat_user_reference";

// Stable per-browser identifier sent with every chat request so the backend
// can rate-limit a single user and avoid excessive Groq token usage.
export function getUserReference(): string {
  if (typeof window === "undefined") return "server";

  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return existing;

  const reference = crypto.randomUUID();
  window.localStorage.setItem(STORAGE_KEY, reference);
  return reference;
}
