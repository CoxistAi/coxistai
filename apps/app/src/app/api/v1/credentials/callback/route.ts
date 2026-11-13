import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const error = searchParams.get("error");
  const state = searchParams.get("state");

  const baseUrl = request.nextUrl.origin;

  if (error || !code) {
    const errorMsg = error || "missing_code";
    return NextResponse.redirect(
      new URL(`/credentials?error=${encodeURIComponent(errorMsg)}`, baseUrl),
    );
  }

  try {
    const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:4000";
    const redirectUri = `${baseUrl}/api/v1/credentials/callback`;

    // Dispatch token exchange & persistence to backend API
    const response = await fetch(`${apiBaseUrl}/api/v1/auth/google/callback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        state,
        service: "youtube",
        redirectUri,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const msg = data.message || "Failed to connect YouTube";
      return NextResponse.redirect(
        new URL(`/credentials?error=${encodeURIComponent(msg)}`, baseUrl),
      );
    }

    return NextResponse.redirect(
      new URL("/credentials?success=youtube_connected", baseUrl),
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "server_error";
    return NextResponse.redirect(
      new URL(`/credentials?error=${encodeURIComponent(message)}`, baseUrl),
    );
  }
}
