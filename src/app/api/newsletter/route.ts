import { NextRequest, NextResponse } from "next/server";
import { addSubscriber } from "@/lib/newsletter-store";

// Newsletter (price-drop alert) sign-up endpoint.
//
// The inline NewsletterSignup form posts here. No ESP is connected yet, so this
// does NOT send mail or run a double opt-in. What it DOES do is durably retain
// every address (Vercel Blob; see `src/lib/newsletter-store.ts`) so none is lost
// before an ESP is chosen. When one is, wire the subscribe call in alongside the
// store, add double opt-in + rate limiting, and update the privacy policy.
//
// The form has no client JS, so a browser submit navigates to this response; we
// return a small HTML confirmation page when the client accepts HTML, and JSON
// otherwise. The email address is never written to stdout.
export const dynamic = "force-dynamic";

function page(title: string, heading: string, body: string, status: number) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${title}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem;color:#191919">
<h1 style="font-size:1.25rem">${heading}</h1>
<p>${body}</p>
<p><a href="/">Back to Treatments Hub</a></p></body></html>`;
  return new NextResponse(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

// Prefer the article/page the signup came from; fall back to the placement id.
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

export async function POST(req: NextRequest) {
  const wantsHtml = (req.headers.get("accept") || "").includes("text/html");

  let email: FormDataEntryValue | null = null;
  let placement = "";
  try {
    const form = await req.formData();
    email = form.get("email");
    placement = String(form.get("source") || "");
  } catch {
    return wantsHtml
      ? page("Something went wrong", "Something went wrong", "We couldn't read that submission. Please try again.", 400)
      : NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const sourcePath = resolveSourcePath(req, placement);

  let result;
  try {
    result = await addSubscriber(email, sourcePath);
  } catch {
    // Durable sink unreachable — do NOT claim success, and never log the address.
    return wantsHtml
      ? page(
          "Something went wrong",
          "Something went wrong",
          "We couldn't save your email just now. Please try again in a little while.",
          503,
        )
      : NextResponse.json({ ok: false, error: "store_unavailable" }, { status: 503 });
  }

  if (result.status === "invalid") {
    return wantsHtml
      ? page("Check your email address", "Check your email address", "That doesn't look like a valid email address. Please go back and try again.", 400)
      : NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  // "added" and "duplicate" are both success from the reader's point of view.
  return wantsHtml
    ? page(
        "You're on the list",
        "Thanks — you're on the list.",
        "We'll email you when verified GLP-1 prices change. No spam, unsubscribe any time.",
        200,
      )
    : NextResponse.json({ ok: true, stored: true, status: result.status });
}
