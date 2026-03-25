import type { SessionOptions } from "iron-session";

export type SessionData = {
  isLoggedIn: boolean;
  email?: string;
};

const fallbackPassword = "replace-this-demo-session-secret-32+";
const password = process.env.SESSION_SECRET ?? fallbackPassword;

if (password.length < 32) {
  throw new Error("SESSION_SECRET must be at least 32 characters long.");
}

export const sessionOptions: SessionOptions = {
  cookieName: "rewrite-tool-session",
  password,
  ttl: 60 * 60 * 24 * 7,
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
  }
};
