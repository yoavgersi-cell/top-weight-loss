// Inline newsletter signup. Static and server-rendered: a plain HTML form, no
// client JS, no timer, no modal, no exit-intent (operator decision, Dec 3,
// 2026: no intrusive UX; pop-ups can harm mobile SEO).
//
// The form posts to /api/newsletter, which durably retains each address (Vercel
// Blob) so none is lost before an ESP is connected. No mail is sent yet: when an
// ESP is chosen, wire the subscribe call + double opt-in into that route and
// update the privacy policy. This block is safe to ship as-is.
//
// Layout: fixed-height-friendly block with no images and no async content, so
// it cannot cause layout shift. Inputs use 16px text so iOS does not zoom.
export function NewsletterSignup({
  id,
  className = "",
}: {
  /** Unique per placement so label/input ids never collide on one page. */
  id: string;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  const inputId = `${id}-email`;
  return (
    <section
      aria-labelledby={headingId}
      data-newsletter={id}
      className={`rounded-xl border border-gray-200 bg-[#f0f4f8] p-5 sm:p-6 ${className}`}
    >
      {/* A <p>, not a heading, so it can never create a heading-level skip. */}
      <p id={headingId} className="text-[17px] font-bold leading-tight text-[#191919] sm:text-[18px]">
        Get GLP-1 price-drop alerts
      </p>
      <p className="mt-1 text-[14px] leading-snug text-gray-600">
        One short email when verified GLP-1 prices change. No spam.
      </p>
      <form action="/api/newsletter" method="post" className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          className="min-h-[44px] w-full min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 text-[16px] text-[#191919] focus:border-[#0C4B75] focus:outline-none focus:ring-2 focus:ring-[#0C4B75]/20"
        />
        <input type="hidden" name="source" value={id} />
        <button
          type="submit"
          className="min-h-[44px] shrink-0 rounded-lg bg-[#0C4B75] px-5 text-[15px] font-bold text-white hover:bg-[#093a5b] focus:outline-none focus:ring-2 focus:ring-[#0C4B75]/40"
        >
          Notify me
        </button>
      </form>
      <p className="mt-2 text-[12px] leading-snug text-gray-500">
        We use your email only for these alerts and never sell it. Unsubscribe any time. Alerts are information, not
        medical advice or an endorsement of any provider.
      </p>
    </section>
  );
}
