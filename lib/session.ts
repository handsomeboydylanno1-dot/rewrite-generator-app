import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

import { sessionOptions, type SessionData } from "@/lib/session-options";

export async function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions);
}
