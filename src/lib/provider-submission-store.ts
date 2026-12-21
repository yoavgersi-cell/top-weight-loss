// Durable sink for provider-pricing submissions ("submit your prices to be
// considered for the tracker").
//
// This MIRRORS the newsletter store (see `newsletter-store.ts`): no ESP, no
// workflow tool — just a durable record so no lead is lost before a human
// verifies it on the provider's own live site. A submission is only a TIP; it
// never lists a price or changes a ranking. The row goes into the price index
// only after our own dated first-hand read, exactly as Pentides did.
//
// PRIVACY: the submissions blob is written with `access: "private"`, so it is
// NOT reachable by URL the way the public site-config blob is; reading it back
// requires the read-write token. The contact email and submitted content are
// never written to stdout.
//
// PROD REQUIREMENT: the SDK uses `BLOB_READ_WRITE_TOKEN` automatically on Vercel
// (the same token/store that already backs config-store's writes). If that token
// is present we always use Blob. The local filesystem path below is a DEV-ONLY
// fallback for machines with no token (so the append/validate logic can be
// exercised); it never runs on Vercel, where losing the file would lose data.

import { get, put } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";

const BLOB_PATHNAME = "provider-submissions/submissions.json";

export type ProviderSubmissionRecord = {
  providerName: string;
  websiteUrl: string;
  pricing: string;
  contactEmail: string;
  notes: string;
  timestamp: string;
  sourcePath: string;
};

export type SubmitResult =
  | { status: "added" }
  | { status: "invalid"; reason: "provider" | "website" | "pricing" | "email" };

// Same conservative address check as the newsletter store: one @, a dot in the
// domain, no whitespace, sane length. We store intent to be listed, not an
// assertion the address is deliverable.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Keep each field under a sane cap so a single submission can't bloat the blob.
const MAX = { providerName: 200, websiteUrl: 2048, pricing: 5000, contactEmail: 254, notes: 5000 };

function cleanText(raw: unknown, max: number): string {
  if (typeof raw !== "string") return "";
  return raw.trim().slice(0, max);
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  if (!EMAIL_RE.test(email)) return null;
  return email;
}

// Accept a bare domain or a full URL; require at least a dot in the host so a
// one-word typo doesn't get stored as a "website".
function normalizeWebsite(raw: unknown): string | null {
  const s = cleanText(raw, MAX.websiteUrl);
  if (!s) return null;
  const withScheme = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(withScheme);
    if (!u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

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
    process.env.PROVIDER_SUBMISSION_DEV_STORE ||
    path.join(process.cwd(), ".data", "provider-submissions.json")
  );
}

// ---- Blob backend -------------------------------------------------------

async function readBlob(): Promise<ProviderSubmissionRecord[]> {
  try {
    const res = await get(BLOB_PATHNAME, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return [];
    const text = await new Response(res.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as ProviderSubmissionRecord[]) : [];
  } catch {
    // A missing blob (first ever submission) throws BlobNotFound; treat as empty.
    return [];
  }
}

async function writeBlob(records: ProviderSubmissionRecord[]): Promise<void> {
  await put(BLOB_PATHNAME, JSON.stringify(records, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

// ---- Dev filesystem backend (local only; see header) --------------------

async function readFile(): Promise<ProviderSubmissionRecord[]> {
  try {
    const text = await fs.readFile(devStorePath(), "utf8");
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as ProviderSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeFile(records: ProviderSubmissionRecord[]): Promise<void> {
  const file = devStorePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(records, null, 2), "utf8");
}

// ---- Public API ---------------------------------------------------------

async function read(): Promise<ProviderSubmissionRecord[]> {
  if (blobConfigured()) return readBlob();
  if (!onVercel()) return readFile();
  throw new Error("provider-submission store unavailable: BLOB_READ_WRITE_TOKEN not set");
}

async function write(records: ProviderSubmissionRecord[]): Promise<void> {
  if (blobConfigured()) return writeBlob(records);
  if (!onVercel()) return writeFile(records);
  throw new Error("provider-submission store unavailable: BLOB_READ_WRITE_TOKEN not set");
}

/**
 * Validate and durably append one provider submission. Unlike the newsletter
 * store, submissions are NOT deduped: a provider may resubmit updated pricing,
 * and each dated record is kept so the verification queue has the full history.
 * Throws only if the durable sink itself is unreachable (caller returns an error).
 */
export async function addProviderSubmission(
  raw: {
    providerName?: unknown;
    websiteUrl?: unknown;
    pricing?: unknown;
    contactEmail?: unknown;
    notes?: unknown;
  },
  sourcePath: string,
): Promise<SubmitResult> {
  const providerName = cleanText(raw.providerName, MAX.providerName);
  if (!providerName) return { status: "invalid", reason: "provider" };

  const websiteUrl = normalizeWebsite(raw.websiteUrl);
  if (!websiteUrl) return { status: "invalid", reason: "website" };

  const pricing = cleanText(raw.pricing, MAX.pricing);
  if (!pricing) return { status: "invalid", reason: "pricing" };

  const contactEmail = normalizeEmail(raw.contactEmail);
  if (!contactEmail) return { status: "invalid", reason: "email" };

  const notes = cleanText(raw.notes, MAX.notes);

  const records = await read();
  records.push({
    providerName,
    websiteUrl,
    pricing,
    contactEmail,
    notes,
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
