import { NextResponse } from "next/server";
import {
  CHANGELOG_NEWEST,
  CHANGE_KIND_LABEL,
  FEED_PATH,
  HUB,
  INDEX_URL,
  INDEX_VERIFIED,
  changeHeadline,
  entryUrl,
  longDate,
  providerName,
  rfc822,
} from "@/lib/menopause-feed";
import { accessChangeId } from "@/lib/menopause-access-index";

// RSS 2.0 feed of the Menopause Access Index change log: one item per verified
// change, newest first. Every field comes from MENOPAUSE_CHANGELOG - the same
// records the methodology page renders - so the feed can only say what the page
// says. When the change log is empty this still emits a valid, well-formed
// channel with no items (we never fabricate an entry). Mirrors the GLP-1
// tracker's feed (src/app/glp1-price-changes.xml/route.ts).

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const items = CHANGELOG_NEWEST.map((c) => {
    const description = [c.change, c.source ? `Source: ${c.source}.` : ""].filter(Boolean).join(" ");
    return [
      `<item>`,
      `<title>${esc(changeHeadline(c))}</title>`,
      `<link>${esc(entryUrl(c))}</link>`,
      `<guid isPermaLink="false">treatmentshub-menopause-access-${esc(accessChangeId(c))}</guid>`,
      `<pubDate>${rfc822(c.date)}</pubDate>`,
      `<category>${esc(providerName(c.providerId))}</category>`,
      `<category>${esc(CHANGE_KIND_LABEL[c.kind])}</category>`,
      `<description>${esc(description)}</description>`,
      `</item>`,
    ].join("");
  });

  // lastBuildDate is the newest logged change, or the index verification date
  // when the log is empty - always a real, dated value.
  const lastBuild = CHANGELOG_NEWEST[0]?.date ?? INDEX_VERIFIED;

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
    `<channel>`,
    `<title>Treatments Hub Menopause Access Index</title>`,
    `<link>${INDEX_URL}</link>`,
    `<atom:link href="${HUB}${FEED_PATH}" rel="self" type="application/rss+xml" />`,
    `<description>${esc(`Every verified change to how US menopause telehealth providers compare on business model, published price, geographic coverage and insurance. Index last verified ${longDate(INDEX_VERIFIED)}.`)}</description>`,
    `<language>en-us</language>`,
    `<ttl>720</ttl>`,
    `<lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>`,
    `<image><url>${HUB}/icon.png</url><title>Treatments Hub Menopause Access Index</title><link>${INDEX_URL}</link></image>`,
    ...items,
    `</channel>`,
    `</rss>`,
  ].join("\n");

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
