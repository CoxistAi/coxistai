import crypto from "node:crypto";
import { envConfig } from "@/config/env.config";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const TAG_LENGTH = 16;

/**
 * Encrypt sensitive OAuth tokens before persisting in the database.
 */
export function encryptToken(plainText: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const key = Buffer.from(envConfig.ENCRYPTION_KEY, "hex");

  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  // Format: iv:tag:encrypted (hex encoded)
  return `${iv.toString("hex")}:${tag.toString("hex")}:${encrypted.toString("hex")}`;
}

/**
 * Decrypt tokens at runtime for authorized background jobs.
 */
export function decryptToken(cipherText: string): string {
  if (!cipherText || typeof cipherText !== "string") {
    throw new Error("Cipher text must be a non-empty string");
  }

  const parts = cipherText.split(":");
  if (parts.length !== 3) {
    throw new Error("Invalid cipher text format: expected iv:tag:data");
  }

  const [ivHex, tagHex, dataHex] = parts;
  if (
    !ivHex ||
    !tagHex ||
    !dataHex ||
    ivHex.length !== IV_LENGTH * 2 ||
    tagHex.length !== TAG_LENGTH * 2
  ) {
    throw new Error("Corrupt cipher payload: invalid IV or auth tag length");
  }

  const iv = Buffer.from(ivHex, "hex");
  const tag = Buffer.from(tagHex, "hex");
  const encrypted = Buffer.from(dataHex, "hex");
  const key = Buffer.from(envConfig.ENCRYPTION_KEY, "hex");

  try {
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);

    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);

    return decrypted.toString("utf8");
  } catch (err) {
    throw new Error(
      `Token decryption failed: ${err instanceof Error ? err.message : "cipher integrity error"}`,
    );
  }
}
