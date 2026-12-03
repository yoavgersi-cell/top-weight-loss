// Durable sink for newsletter (price-drop alert) sign-ups.
//
// No ESP (email service provider) is connected yet, but a form that discards
// addresses would lose every real signup. So each submission is retained in the
// same place the CMS config lives: Vercel Blob (see `config-store.ts`, which
// reads/writes `site-config.json` in this store via `@vercel/blob`). When an ESP
// is chosen, these records are the backfill list.
//
// PRIVACY: the subscribers blob is written with `access: "private"`, so it is
// NOT reachable by URL the way the public site-config blob is; reading it back
// requires the read-write token. Emails are never written to stdout.
//
// PROD REQUIREMENT: the SDK uses `BLOB_READ_WRITE_TOKEN` automatically on Vercel
// (the same token/store that already backs config-store's writes). If that token
// is present we always use Blob. The local filesystem path below is a DEV-ONLY
// fallback for machines with no token (so the append/validate/dedupe logic can be
// exercised); it never runs on Vercel, where losing the file would lose data.

import { get, put } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";

const BLOB_PATHNAME = "newsletter/subscribers.json";

export type SubscriberRecord = {
  email: string;
  timestamp: string;
  sourcePath: string;
};

export type AddResult =
  | { status: "added" }
  | { status: "duplicate" }
  | { status: "invalid" };

// Conservative, intentionally simple address check: one @, a dot in the domain,
// no whitespace, sane length. We are storing intent to subscribe, not asserting
// deliverability (the ESP double-opt-in will do that later).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  if (!EMAIL_RE.test(email)) return null;
  return email;
}

// The SDK picks up BLOB_READ_WRITE_TOKEN (or an OIDC token + store id) on its
// own; this just tells us whether the real durable sink is reachable.
function blobConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
  );
}

function onVercel(): boolean {
  return Boolean(process.env.VERCEL);
}

function devStorePath(): string {
  return (
    process.env.NEWSLETTER_DEV_STORE ||
    path.join(process.cwd(), ".data", "newsletter-subscribers.json")
  );
}

// ---- Blob backend -------------------------------------------------------

async function readBlob(): Promise<SubscriberRecord[]> {
  try {
    // useCache:false so the read-modify-write cycle sees the latest write.
    const res = await get(BLOB_PATHNAME, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return [];
    const text = await new Response(res.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as SubscriberRecord[]) : [];
  } catch {
    // A missing blob (first ever signup) throws BlobNotFound; treat as empty.
    return [];
  }
}

async function writeBlob(records: SubscriberRecord[]): Promise<void> {
  await put(BLOB_PATHNAME, JSON.stringify(records, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

// ---- Dev filesystem backend (local only; see header) --------------------

async function readFile(): Promise<SubscriberRecord[]> {
  try {
    const text = await fs.readFile(devStorePath(), "utf8");
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as SubscriberRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeFile(records: SubscriberRecord[]): Promise<void> {
  const file = devStorePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(records, null, 2), "utf8");
}

// ---- Public API ---------------------------------------------------------

async function read(): Promise<SubscriberRecord[]> {
  if (blobConfigured()) return readBlob();
  if (!onVercel()) return readFile();
  // On Vercel with no token the fs is ephemeral; refuse rather than lose data.
  throw new Error("newsletter store unavailable: BLOB_READ_WRITE_TOKEN not set");
}

async function write(records: SubscriberRecord[]): Promise<void> {
  if (blobConfigured()) return writeBlob(records);
  if (!onVercel()) return writeFile(records);
  throw new Error("newsletter store unavailable: BLOB_READ_WRITE_TOKEN not set");
}

/**
 * Validate, dedupe and durably append one signup. Read-modify-write: a brand new
 * address is appended; an address already on the list is a no-op "duplicate".
 * Throws only if the durable sink itself is unreachable (caller returns an error).
 */
export async function addSubscriber(
  rawEmail: unknown,
  sourcePath: string,
): Promise<AddResult> {
  const email = normalizeEmail(rawEmail);
  if (!email) return { status: "invalid" };

  const records = await read();
  if (records.some((r) => r.email === email)) {
    return { status: "duplicate" };
  }

  records.push({
    email,
    timestamp: new Date().toISOString(),
    sourcePath: sourcePath || "unknown",
  });
  await write(records);
  return { status: "added" };
}

/** Whether a genuinely durable (non-ephemeral) sink is available in this env. */
export function durableSinkAvailable(): boolean {
  return blobConfigured() || !onVercel();
}
