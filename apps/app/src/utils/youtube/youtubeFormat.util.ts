export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }
  return value.toLocaleString("en-US");
}

export function formatDurationSeconds(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatDelta(deltaPercent: number): string {
  const sign = deltaPercent >= 0 ? "+" : "";
  return `${sign}${deltaPercent.toFixed(1)}%`;
}

export function normalizeIdentityPill(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

const ROOT_NICHE_BLOCKLIST = new Set([
  "digital creator",
  "artist",
  "content creator",
  "influencer",
]);

export function validateIdentityPill(
  raw: string,
  existing: string[],
): { ok: true; value: string } | { ok: false; error: string } {
  const normalized = normalizeIdentityPill(raw);
  if (normalized.length < 2 || normalized.length > 40) {
    return { ok: false, error: "Pill must be 2 to 40 characters." };
  }
  if (ROOT_NICHE_BLOCKLIST.has(normalized)) {
    return {
      ok: false,
      error: `"${normalized}" is too broad. Try a specific niche.`,
    };
  }
  if (existing.includes(normalized)) {
    return { ok: false, error: "This pill is already added." };
  }
  if (existing.length >= 5) {
    return { ok: false, error: "Maximum 5 pills per platform." };
  }
  return { ok: true, value: normalized };
}
