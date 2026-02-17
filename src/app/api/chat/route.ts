import { NextResponse } from "next/server";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "https://n8n-automation-test.iohealth.com";

export async function POST(request: Request) {
  const body = await request.json();

  const res = await fetch(`${API_URL}/webhook/ix/v2`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
