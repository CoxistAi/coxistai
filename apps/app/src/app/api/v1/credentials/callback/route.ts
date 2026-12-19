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

  // Determine service target from state parameter (supports signed `payload.sig` and legacy plain base64url)
  let targetService = "youtube";
  if (state) {
    try {
      const encodedPayload = state.includes(".") ? state.split(".")[0] : state;
      if (encodedPayload) {
        const decoded = JSON.parse(
          Buffer.from(encodedPayload, "base64url").toString("utf8"),
        );
        if (decoded.service) {
          targetService = String(decoded.service).toLowerCase();
        }
      }
    } catch {
      if (state.toLowerCase().includes("instagram")) targetService = "instagram";
      else if (state.toLowerCase().includes("facebook")) targetService = "facebook";
    }
  }

  const isMeta = targetService === "instagram" || targetService === "facebook";
  const callbackEndpoint = isMeta
    ? "/api/v1/auth/meta/callback"
    : "/api/v1/auth/google/callback";

  try {
    const apiBaseUrl =
      process.env.API_BASE_URL ||
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "http://localhost:4000";
    const redirectUri = `${baseUrl}/api/v1/credentials/callback`;

    // Dispatch token exchange & persistence to backend API
    const response = await fetch(`${apiBaseUrl}${callbackEndpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        state,
        service: targetService,
        redirectUri,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as Record<string, any>;

    if (!response.ok) {
      const msg = data.message || `Failed to connect ${targetService}`;
      return NextResponse.redirect(
        new URL(`/credentials?error=${encodeURIComponent(msg)}`, baseUrl),
      );
    }

    return NextResponse.redirect(
      new URL(`/credentials?success=${targetService}_connected`, baseUrl),
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "server_error";
    return NextResponse.redirect(
      new URL(`/credentials?error=${encodeURIComponent(message)}`, baseUrl),
    );
  }
}
