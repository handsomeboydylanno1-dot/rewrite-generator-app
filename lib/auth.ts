import { redirect } from "next/navigation";

import { getSession } from "@/lib/session";

export const DEMO_USER = {
  email: "admin@test.com",
  password: "123456"
};

export function validateCredentials(email: string, password: string) {
  return email === DEMO_USER.email && password === DEMO_USER.password;
}

export async function requireLogin() {
  const session = await getSession();

  if (!session.isLoggedIn) {
    redirect("/login");
  }

  return session;
}
