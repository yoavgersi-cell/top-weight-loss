// Inline provider-pricing submission form. Static and server-rendered: a plain
// HTML form, no client JS, no timer, no modal, no exit-intent (same no-popup
// stance as NewsletterSignup; pop-ups can harm mobile SEO).
//
// The form posts to /api/provider-submission, which durably retains each
// submission (Vercel Blob) so no lead is lost. No mail is sent: a submission is
// a verification TIP, not a listing. We verify each price independently on the
// provider's own live site before anything is listed; listing is editorial and
// free; submitting does not buy placement or a higher ranking. That stance is
// stated in the form itself so it can't be mistaken for paid placement.
export function ProviderSubmissionForm({
  id,
  className = "",
}: {
  /** Unique per placement so label/input ids never collide on one page. */
  id: string;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  const f = (name: string) => `${id}-${name}`;
  const label = "mb-1 block text-[13px] font-semibold text-[#191919]";
  const field =
    "min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 text-[16px] text-[#191919] focus:border-[#0C4B75] focus:outline-none focus:ring-2 focus:ring-[#0C4B75]/20";
  return (
    <section
      aria-labelledby={headingId}
      data-provider-submission={id}
      className={`rounded-xl border border-gray-200 bg-[#f0f4f8] p-5 sm:p-6 ${className}`}
    >
      {/* A <p>, not a heading, so it can never create a heading-level skip when
          embedded under a section's own h2. */}
      <p id={headingId} className="text-[17px] font-bold leading-tight text-[#191919] sm:text-[18px]">
        Providers: submit your current pricing
      </p>
      <p className="mt-1 text-[14px] leading-relaxed text-gray-600">
        Run a US telehealth GLP-1 service? Send your current prices to be considered for the tracker. We read every
        figure on your own live site and date it before we list anything.
      </p>
      <p className="mt-2 rounded-lg border border-[#0C4B75]/20 bg-white px-3 py-2 text-[13px] leading-relaxed text-gray-700">
        <strong className="text-[#191919]">Listing is editorial and free.</strong> We verify independently from your
        own site before listing, and submitting does <strong className="text-[#191919]">not</strong> buy placement or a
        higher ranking. A submission is a tip for our queue, not a paid slot.
      </p>
      <form action="/api/provider-submission" method="post" className="mt-4 space-y-3">
        <div>
          <label htmlFor={f("providerName")} className={label}>
            Provider name
          </label>
          <input id={f("providerName")} name="providerName" type="text" required maxLength={200} className={field} />
        </div>
        <div>
          <label htmlFor={f("websiteUrl")} className={label}>
            Website URL
          </label>
          <input
            id={f("websiteUrl")}
            name="websiteUrl"
            type="url"
            required
            placeholder="https://"
            inputMode="url"
            maxLength={2048}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={f("pricing")} className={label}>
            Prices and plans
          </label>
          <textarea
            id={f("pricing")}
            name="pricing"
            required
            rows={4}
            maxLength={5000}
            placeholder="e.g. compounded semaglutide $149/mo, compounded tirzepatide $299/mo, membership fee, promo terms"
            className={`${field} min-h-[92px] py-2 leading-snug`}
          />
        </div>
        <div>
          <label htmlFor={f("contactEmail")} className={label}>
            Contact email
          </label>
          <input
            id={f("contactEmail")}
            name="contactEmail"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            maxLength={254}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={f("notes")} className={label}>
            Notes <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            id={f("notes")}
            name="notes"
            rows={2}
            maxLength={5000}
            placeholder="Anything else we should know — promo end dates, where the price is published on your site, etc."
            className={`${field} min-h-[60px] py-2 leading-snug`}
          />
        </div>
        <input type="hidden" name="source" value={id} />
        <button
          type="submit"
          className="min-h-[44px] rounded-lg bg-[#0C4B75] px-5 text-[15px] font-bold text-white hover:bg-[#093a5b] focus:outline-none focus:ring-2 focus:ring-[#0C4B75]/40"
        >
          Submit for verification
        </button>
      </form>
      <p className="mt-2 text-[12px] leading-snug text-gray-500">
        We use your email only to follow up on this submission and never sell it. Compounded medicines are not
        FDA-approved; we note that on every compounded row. Sending pricing is not an endorsement or a partnership.
      </p>
    </section>
  );
}
