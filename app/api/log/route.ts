import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const data = await request.json()
    // Log to server terminal
    console.log("[client-log]", data?.msg ?? data)
  } catch (e) {
    console.log("[client-log] (invalid json):", e)
  }

  return NextResponse.json({ ok: true })
}
