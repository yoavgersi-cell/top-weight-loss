import { NextRequest, NextResponse } from "next/server";

// PLACEHOLDER newsletter endpoint.
//
// TODO(ESP): PENDING THE OPERATOR'S EMAIL SERVICE PROVIDER CHOICE. There is no
// email service connected. This route validates nothing beyond the shape of the
// address, returns 200, and does NOT store, forward or log the address. Before
// launch: pick an ESP, subscribe the address server-side here (double opt-in),
// add rate limiting / bot protection, and update the privacy policy. Do not
// describe signups as "stored" or "subscribed" anywhere until that is done.
export const dynamic = "force-dynamic";

const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Price alerts not live yet</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem;color:#191919">
<h1 style="font-size:1.25rem">Thanks for your interest</h1>
<p>Price-drop alerts are not live yet, so your email address was not saved. Please check back soon.</p>
<p><a href="/">Back to Treatments Hub</a></p></body></html>`;

export async function POST(req: NextRequest) {
  const wantsHtml = (req.headers.get("accept") || "").includes("text/html");
  if (wantsHtml) {
    return new NextResponse(HTML, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  return NextResponse.json({ ok: true, stored: false });
}
