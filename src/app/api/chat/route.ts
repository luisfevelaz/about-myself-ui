import { NextRequest, NextResponse } from "next/server";

// Proxies to the FastAPI/Groq RAG backend (see /backend). The frontend never
// talks to Groq directly, keeping the API key server-side only.
const BACKEND_CHAT_URL =
  process.env.BACKEND_CHAT_URL ?? "http://localhost:8000/api/chat";

export async function POST(request: NextRequest) {
  const body = await request.json();

  try {
    const backendResponse = await fetch(BACKEND_CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await backendResponse.json().catch(() => null);

    if (!backendResponse.ok || !data) {
      return NextResponse.json(
        {
          message:
            data?.detail ??
            "Something went wrong reaching Casey. Please try again.",
        },
        { status: backendResponse.status || 502 }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      {
        message:
          "Casey's backend is unreachable right now. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
