import { NextRequest, NextResponse } from "next/server";
import { addProviderSubmission } from "@/lib/provider-submission-store";

// Provider-pricing submission endpoint ("submit your prices to be considered
// for the tracker").
//
// This MIRRORS the newsletter route: the inline ProviderSubmissionForm posts
// here, there is no client JS, and a browser submit navigates to this response,
// so we return a small HTML confirmation page when the client accepts HTML and
// JSON otherwise. The submission is durably retained (Vercel Blob; see
// `src/lib/provider-submission-store.ts`) so no lead is lost.
//
// INDEPENDENCE: a submission is only a tip. We verify each price independently
// on the provider's own live site before anything is listed; listing is
// editorial and free; submitting does not buy placement or a higher ranking.
// The confirmation copy says so. The contact email and submitted content are
// never written to stdout.
export const dynamic = "force-dynamic";

function page(title: string, heading: string, body: string, status: number) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${title}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem;color:#191919">
<h1 style="font-size:1.25rem">${heading}</h1>
<p>${body}</p>
<p><a href="/weight-loss/how-we-verify-prices">Back to how we verify prices</a></p></body></html>`;
  return new NextResponse(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

// Prefer the page the submission came from; fall back to the placement id.
function resolveSourcePath(req: NextRequest, placement: string): string {
  const referer = req.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).pathname || placement || "unknown";
    } catch {
      /* ignore malformed referer */
    }
  }
  return placement || "unknown";
}

const INVALID_COPY: Record<string, string> = {
  provider: "Please go back and add the provider name.",
  website: "That website address doesn't look right. Please go back and add the provider's live site.",
  pricing: "Please go back and add the prices or plans you want us to verify.",
  email: "That doesn't look like a valid contact email. Please go back and try again.",
};

export async function POST(req: NextRequest) {
  const wantsHtml = (req.headers.get("accept") || "").includes("text/html");

  let fields: {
    providerName?: string;
    websiteUrl?: string;
    pricing?: string;
    contactEmail?: string;
    notes?: string;
  } = {};
  let placement = "";
  try {
    const form = await req.formData();
    fields = {
      providerName: String(form.get("providerName") || ""),
      websiteUrl: String(form.get("websiteUrl") || ""),
      pricing: String(form.get("pricing") || ""),
      contactEmail: String(form.get("contactEmail") || ""),
      notes: String(form.get("notes") || ""),
    };
    placement = String(form.get("source") || "");
  } catch {
    return wantsHtml
      ? page("Something went wrong", "Something went wrong", "We couldn't read that submission. Please try again.", 400)
      : NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const sourcePath = resolveSourcePath(req, placement);

  let result;
  try {
    result = await addProviderSubmission(fields, sourcePath);
  } catch {
    // Durable sink unreachable — do NOT claim success, and never log the content.
    return wantsHtml
      ? page(
          "Something went wrong",
          "Something went wrong",
          "We couldn't save your submission just now. Please try again in a little while.",
          503,
        )
      : NextResponse.json({ ok: false, error: "store_unavailable" }, { status: 503 });
  }

  if (result.status === "invalid") {
    return wantsHtml
      ? page("Check your submission", "Check your submission", INVALID_COPY[result.reason], 400)
      : NextResponse.json({ ok: false, error: `invalid_${result.reason}` }, { status: 400 });
  }

  return wantsHtml
    ? page(
        "Thanks — we've got your submission",
        "Thanks — we've got your submission.",
        "We verify every price independently on your own live site before we list anything. Listing is editorial and free, and submitting does not buy placement or a higher ranking. If we add you, your prices will carry the date we read them, like every other row.",
        200,
      )
    : NextResponse.json({ ok: true, stored: true, status: result.status });
}
