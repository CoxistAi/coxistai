import { config } from "dotenv";

config();

export interface ServerEnv {
  PORT: number;
  DATABASE_URL: string;
  DIRECT_URL?: string | undefined;
  GCP_CLIENT_ID: string;
  GCP_CLIENT_SECRET: string;
  GCP_REDIRECT_URI: string;
  META_APP_ID?: string | undefined;
  META_APP_SECRET?: string | undefined;
  META_REDIRECT_URI: string;
  ENCRYPTION_KEY: string;
  CORS_ORIGIN: string;
}

const required = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const requiredHexKey = (key: string, expectedBytes: number): string => {
  const value = required(key).trim();
  const expectedLength = expectedBytes * 2;
  if (!new RegExp(`^[0-9a-fA-F]{${expectedLength}}$`).test(value)) {
    throw new Error(
      `Invalid ${key}: expected a ${expectedLength}-character hex string (${expectedBytes} bytes).`,
    );
  }
  return value;
};

export const envConfig: ServerEnv = {
  PORT: Number(process.env.PORT) || 4000,
  DATABASE_URL: required("DATABASE_URL"),
  DIRECT_URL: process.env.DIRECT_URL,
  GCP_CLIENT_ID: required("GCP_CLIENT_ID"),
  GCP_CLIENT_SECRET: required("GCP_CLIENT_SECRET"),
  GCP_REDIRECT_URI:
    process.env.GCP_REDIRECT_URI ||
    "http://localhost:3000/api/v1/credentials/callback",
  META_APP_ID: process.env.APP_ID || process.env.META_APP_ID,
  META_APP_SECRET: process.env.APP_SECRET || process.env.META_APP_SECRET,
  META_REDIRECT_URI:
    process.env.META_REDIRECT_URI ||
    process.env.GCP_REDIRECT_URI ||
    "http://localhost:3000/api/v1/credentials/callback",
  ENCRYPTION_KEY: requiredHexKey("ENCRYPTION_KEY", 32),
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",
};
