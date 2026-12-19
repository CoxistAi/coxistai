import crypto from "node:crypto";
import { envConfig } from "@/config/env.config";

export interface OAuthStatePayload {
  service: string;
  userId: string | null;
  customState: string;
  nonce: string;
  exp: number;
}

const DEFAULT_TTL_MS = 10 * 60 * 1000; // 10 minutes

function getSigningKey(): Buffer {
  return Buffer.from(envConfig.ENCRYPTION_KEY, "hex");
}

function sign(data: string): string {
  return crypto
    .createHmac("sha256", getSigningKey())
    .update(data)
    .digest("base64url");
}

/**
 * Create an HMAC-SHA256 signed, expiring OAuth state token (`payload.sig`).
 */
export function createSignedOAuthState(params: {
  service: string;
  userId?: string | null | undefined;
  customState?: string | undefined;
  ttlMs?: number;
}): string {
  const payload: OAuthStatePayload = {
    service: params.service,
    userId: params.userId ?? null,
    customState: params.customState ?? `${params.service}_connect`,
    nonce: crypto.randomBytes(12).toString("hex"),
    exp: Date.now() + (params.ttlMs ?? DEFAULT_TTL_MS),
  };

  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

/**
 * Verify an HMAC-signed OAuth state token. Returns null if tampered, malformed, or expired.
 */
export function verifySignedOAuthState(
  token: string,
): OAuthStatePayload | null {
  if (!token || typeof token !== "string") return null;

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0) return null;

  const encoded = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  if (!encoded || !providedSig) return null;

  const expectedSig = sign(encoded);
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as Partial<OAuthStatePayload>;

    if (
      typeof parsed.service !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp < Date.now()
    ) {
      return null;
    }

    return {
      service: parsed.service,
      userId: typeof parsed.userId === "string" ? parsed.userId : null,
      customState:
        typeof parsed.customState === "string" ? parsed.customState : "",
      nonce: typeof parsed.nonce === "string" ? parsed.nonce : "",
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}
