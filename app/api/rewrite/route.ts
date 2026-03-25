import { NextResponse } from "next/server";

import { getSession } from "@/lib/session";

export const runtime = "nodejs";

const WEBHOOK_URL = "https://n8n.beautyu.top/webhook/rewrite";

export async function POST(request: Request) {
  const session = await getSession();

  if (!session.isLoggedIn) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | { text?: string }
    | null;
  const text = body?.text?.trim() ?? "";

  if (!text) {
    return NextResponse.json(
      { message: "Please enter text before generating." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text }),
      cache: "no-store"
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "The rewrite service request failed." },
        { status: 502 }
      );
    }

    const data = (await response.json().catch(() => null)) as
      | { result?: string }
      | null;

    if (typeof data?.result !== "string") {
      return NextResponse.json(
        { message: "The rewrite service returned an invalid response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ result: data.result });
  } catch {
    return NextResponse.json(
      { message: "An error occurred while contacting the rewrite service." },
      { status: 500 }
    );
  }
}
