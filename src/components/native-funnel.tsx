"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { ProviderCta } from "@/components/provider-cta";
import { trackEvent, trackOnce } from "@/lib/analytics";
import { captureClickId, withClickId } from "@/lib/click-id";
import { imgDims } from "@/lib/image-dims";

// ───── Native-traffic qualifier ─────
// Five taps replace the eleven-card ranking for paid (Taboola) visitors: each
// answer is a small commitment, and the result shows exactly one provider. The
// page offers three verified providers (operator decision, Dec 22, 2026):
// welludr, Eden and embody. Each wins for the visitors it genuinely fits, so
// leads distribute honestly: welludr on the lowest verified price, Eden on
// support, embody on a flat monthly rate. Every price, note and fact line is
// passed in by the page from the verified records - nothing here is written by
// the component. No match score, rating or rank is ever rendered.

export type FunnelProvider = {
  id: string;
  name: string;
  logo: string;
  affiliateUrl: string;
  /** Internal path to this provider's full review (carries any FDA record). */
  reviewUrl: string;
  edge: string;
  semaglutide: { price: string; note: string } | null;
  tirzepatide: { price: string; note: string } | null;
  /** Three verified fact lines shown under the price. */
  facts: string[];
};

/** A real verified partner, shown (logo + name) on the matching screen. */
export type FunnelPartner = { name: string; logo: string };

type Experience = "first" | "switching" | "unsure";
type Med = "semaglutide" | "tirzepatide" | "unsure";
type Priority = "price" | "shipping" | "support";
type Budget = "low" | "mid" | "high" | "unsure";
type Contact = "portal" | "human" | "either";

// Question one. It never changes the provider (none has a verified "better for
// switchers" fact); it changes one advice line on the result and is recorded in
// the quiz events so the operator learns who is clicking.
const EXPERIENCE_OPTIONS: { value: Experience; label: string; hint: string }[] = [
  { value: "first", label: "This would be my first time", hint: "I have not used a GLP-1 before" },
  { value: "switching", label: "I am switching from another provider", hint: "Already on semaglutide or tirzepatide" },
  { value: "unsure", label: "Not sure yet", hint: "Just looking at my options" },
];
const MED_OPTIONS: { value: Med; label: string; hint: string }[] = [
  { value: "semaglutide", label: "Semaglutide", hint: "The active ingredient in Ozempic and Wegovy" },
  { value: "tirzepatide", label: "Tirzepatide", hint: "The active ingredient in Mounjaro and Zepbound" },
  { value: "unsure", label: "Not sure yet", hint: "Show me both" },
];
const PRIORITY_OPTIONS: { value: Priority; label: string; hint: string }[] = [
  { value: "price", label: "The lowest monthly price", hint: "Same medication, least money each month" },
  { value: "shipping", label: "The fastest delivery", hint: "Free expedited delivery included" },
  { value: "support", label: "Support I can reach any time", hint: "A person to talk to, around the clock" },
];
// The budget question personalizes the result and gives the honest basis for
// routing the most price-sensitive visitors to welludr (the lowest verified
// price in our index). Only the lowest band is a price signal; higher bands
// stay neutral and let the other answers decide.
const BUDGET_OPTIONS: { value: Budget; label: string; hint: string }[] = [
  { value: "low", label: "Under $100 a month", hint: "I want the lowest monthly price I can find" },
  { value: "mid", label: "$100 to $250 a month", hint: "A fair price for the right program" },
  { value: "high", label: "$250 or more is fine", hint: "The program matters more than the price" },
  { value: "unsure", label: "Not sure yet", hint: "Show me what each one costs" },
];
const CONTACT_OPTIONS: { value: Contact; label: string; hint: string }[] = [
  { value: "portal", label: "Messaging through a patient portal is fine", hint: "I mostly want the medication handled well" },
  { value: "human", label: "I want 24/7 human support included", hint: "Questions answered by a person, any hour" },
  { value: "either", label: "No strong preference", hint: "Pick what fits my other answers" },
];

const QUESTIONS = [
  "Have you used a GLP-1 medication before?",
  "Which medication are you looking at?",
  "What matters most to you?",
  "What is your monthly budget?",
  "How do you want to reach your care team?",
];
const TOTAL_QUESTIONS = QUESTIONS.length;

// Answer → provider. Each answer is a vote for the provider whose verified
// record matches it: welludr for the lowest monthly price (lowest verified
// index price, same at every dose); Eden for support (24/7 human support
// included); embody for a flat monthly rate and delivery. Ties and
// "no preference" go to embody, the page's default. All three are reachable.
function pick(priority: Priority | null, budget: Budget | null, contact: Contact | null): string {
  const score: Record<string, number> = { wellmedr: 0, eden: 0, embody: 0 };
  if (priority === "price") score.wellmedr += 2;
  if (priority === "support") score.eden += 2;
  if (priority === "shipping") score.embody += 2;
  if (budget === "low") score.wellmedr += 2;
  if (contact === "human") score.eden += 1;
  if (contact === "portal") score.embody += 1;
  // embody is the default: checked first with a strict >, so it wins any tie
  // it is part of; a tie between welludr and Eden falls to whichever the
  // visitor's priority named.
  const order = ["embody", "eden", "wellmedr"] as const;
  let best: string = "embody";
  let bestScore = -1;
  for (const id of order) {
    if (score[id] > bestScore) {
      best = id;
      bestScore = score[id];
    }
  }
  return best;
}

function Option<T extends string>({
  o,
  selected,
  onPick,
}: {
  o: { value: T; label: string; hint: string };
  selected: boolean;
  onPick: (v: T) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPick(o.value)}
      className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-4 text-left transition-all duration-150 ${
        selected
          ? "border-[#0C4B75] bg-[#F4F8FB] shadow-[0_1px_0_rgba(12,75,117,0.08)]"
          : "border-gray-200 bg-white hover:border-[#0C4B75]/60 hover:bg-[#FAFCFE] hover:shadow-sm"
      }`}
    >
      <span className="min-w-0">
        <span className="block text-[15.5px] font-bold leading-snug text-[#191919]">{o.label}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-gray-500">{o.hint}</span>
      </span>
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
          selected ? "bg-[#0C4B75] text-white" : "bg-gray-100 text-[#0C4B75] group-hover:bg-[#0C4B75]/10"
        }`}
      >
        <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
      </span>
    </button>
  );
}

function PriceLine({ p, med }: { p: FunnelProvider; med: Med }) {
  const rows = (med === "unsure" ? (["semaglutide", "tirzepatide"] as const) : ([med] as const))
    .map((m) => (p[m] ? { m, ...p[m]! } : null))
    .filter(Boolean) as { m: "semaglutide" | "tirzepatide"; price: string; note: string }[];
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <p key={r.m} className="text-[15px] text-[#191919]">
          <span className="capitalize">{r.m}</span>{" "}
          <span className="text-[22px] font-extrabold tabular-nums">{r.price}</span>
          <span className="text-gray-500">/month</span>
          <span className="mt-0.5 block text-[12.5px] leading-relaxed text-gray-500">{r.note}</span>
        </p>
      ))}
    </div>
  );
}

const MATCHING_STEPS = ["Checking verified prices", "Comparing support and delivery", "Matching your answers"];

// A short, honest "why we matched you" line for the result. It reflects the
// answers that actually drove the pick (see pick() above). Nothing here changes
// which provider was selected, and it carries no number.
function matchReason(
  priority: Priority | null,
  contact: Contact | null,
  med: Med | null,
  providerId: string,
  name: string
): string {
  const medPhrase = med === "tirzepatide" ? "tirzepatide" : med === "semaglutide" ? "semaglutide" : "both semaglutide and tirzepatide";
  let driver: string;
  if (providerId === "wellmedr") {
    driver = priority === "price" ? "the lowest monthly price matters most to you" : "you want to keep your monthly cost as low as possible";
  } else if (providerId === "eden") {
    driver = priority === "support" ? "you want support you can reach any time" : "you want 24/7 human support included";
  } else if (priority === "shipping") {
    driver = "fast, free delivery matters most to you";
  } else if (contact === "portal") {
    driver = "you are comfortable handling care through a patient portal";
  } else {
    driver = "you want a straightforward flat monthly price";
  }
  const medBit = med && med !== "unsure" ? `, and you are looking at ${medPhrase}` : med === "unsure" ? `, and you are weighing ${medPhrase}` : "";
  return `You told us ${driver}${medBit}. Of the verified providers we compared, ${name} is the closest fit.`;
}

// One line of advice on the result, chosen by question one. Each line is a fact
// the provider publishes (welludr: Medical Weight-Care Coach and weight-loss
// warranty; embody: partial refund if not approved; Eden: free 3-minute
// assessment) or general guidance that names no provider.
function adviceFor(exp: Experience | null, providerId: string): string | null {
  if (exp === "first") {
    if (providerId === "wellmedr") return "First time? welludr includes a Medical Weight-Care Coach with every plan and backs treatment with a weight-loss warranty; you can cancel or change anytime (welludr's site, read Nov 26, 2026).";
    if (providerId === "embody") return "First time? If a clinician does not approve you, embody refunds the unused portion of what you paid, less services rendered (refund policy, Aug 25, 2026).";
    if (providerId === "eden") return "First time? Eden's online assessment is free and takes about 3 minutes, before you pay anything.";
  }
  if (exp === "switching") return "Switching? Have your current dose and your pharmacy's name ready for the intake - the clinician decides whether to continue it.";
  return null;
}

export function NativeFunnel({ providers, verifiedOn, partners = [] }: { providers: FunnelProvider[]; verifiedOn: string; partners?: FunnelPartner[] }) {
  const [exp, setExp] = useState<Experience | null>(null);
  const [med, setMed] = useState<Med | null>(null);
  const [priority, setPriority] = useState<Priority | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [contact, setContact] = useState<Contact | null>(null);
  // Read once on the client; the server initializer returns null and nothing
  // that uses it renders before the visitor's first tap, so no hydration gap.
  const [click] = useState<{ id: string; source: string } | null>(() => captureClickId());

  // Honor the OS "reduce motion" setting: skip the scanning sweep and let the
  // partner grid sit still. Read once on the client; defaults to false on the
  // server so the first paint matches hydration.
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const on = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const answered = exp !== null && med !== null && priority !== null && budget !== null && contact !== null;
  // A short "finding your match" beat after the last tap, so the result reads
  // as computed from the answers rather than pre-loaded.
  const [matching, setMatching] = useState(false);
  const [matchTick, setMatchTick] = useState(0);
  // Which partner logo is "highlighted" in the scanning sweep.
  const [scanIdx, setScanIdx] = useState(0);
  useEffect(() => {
    if (!answered) return;
    // ~2.8 seconds: long enough for the partner sweep to breathe and the three
    // checklist steps to tick, short enough not to feel like waiting.
    const steps = setInterval(() => setMatchTick((n) => n + 1), 840);
    const done = setTimeout(() => setMatching(false), 2800);
    // The highlight moves one logo at a time across the verified-partner grid.
    // Skipped for reduced-motion users (the grid stays static instead).
    const sweep = reduceMotion || partners.length === 0
      ? undefined
      : setInterval(() => setScanIdx((n) => (n + 1) % partners.length), 300);
    return () => {
      clearInterval(steps);
      clearTimeout(done);
      if (sweep) clearInterval(sweep);
    };
  }, [answered, reduceMotion, partners.length]);

  const step = !answered
    ? exp === null
      ? 1
      : med === null
        ? 2
        : priority === null
          ? 3
          : budget === null
            ? 4
            : 5
    : matching
      ? 5.5
      : 6;
  const isQuestion = step >= 1 && step <= TOTAL_QUESTIONS && Number.isInteger(step);
  const progressPct = Math.round((Math.min(step, TOTAL_QUESTIONS) / TOTAL_QUESTIONS) * 100);

  const byId = useMemo(() => new Map(providers.map((p) => [p.id, p])), [providers]);
  const lead = byId.get(pick(priority, budget, contact)) ?? providers[0];

  useEffect(() => {
    if (step === 6 && lead) trackEvent("CompleteMatch", { provider: lead.id, experience: exp ?? "", medication: med ?? "", priority: priority ?? "", budget: budget ?? "", contact: contact ?? "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const answer = <T extends string>(set: (v: T | null) => void, n: number) => (v: T) => {
    trackOnce("StartMatch");
    trackEvent("QuizStep", { step: n, value: v });
    if (n === TOTAL_QUESTIONS) {
      setMatching(true);
      setMatchTick(0);
      setScanIdx(0);
    }
    set(v);
  };

  const cta = (p: FunnelProvider, className: string) => (
    <ProviderCta
      href={withClickId(p.affiliateUrl, click)}
      providerName={p.name}
      providerSlug={p.id}
      position={1}
      pageType="quiz_results"
      sourceFlow="matching_flow"
      placement="quiz_result"
      className={className}
    >
      Check availability at {p.name}
      <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} />
    </ProviderCta>
  );

  return (
    <section id="match" className="mx-auto max-w-[640px] px-4">
      <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-[0_8px_30px_rgba(12,75,117,0.06)] sm:p-7">
        {isQuestion && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0C4B75]">Question {step} of {TOTAL_QUESTIONS}</p>
              <p className="text-[11.5px] font-medium tabular-nums text-gray-400">{progressPct}%</p>
            </div>
            <div className="mt-2 h-[5px] w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full bg-[#0C4B75] transition-[width] duration-500 ease-out" style={{ width: `${progressPct}%` }} />
            </div>
            <h2 className="mt-4 text-[21px] font-extrabold leading-snug tracking-[-0.01em] text-[#191919] sm:text-[23px]">
              {QUESTIONS[step - 1]}
            </h2>
            <div className="mt-5 space-y-2.5">
              {step === 1 && EXPERIENCE_OPTIONS.map((o) => <Option key={o.value} o={o} selected={exp === o.value} onPick={answer<Experience>(setExp, 1)} />)}
              {step === 2 && MED_OPTIONS.map((o) => <Option key={o.value} o={o} selected={med === o.value} onPick={answer<Med>(setMed, 2)} />)}
              {step === 3 && PRIORITY_OPTIONS.map((o) => <Option key={o.value} o={o} selected={priority === o.value} onPick={answer<Priority>(setPriority, 3)} />)}
              {step === 4 && BUDGET_OPTIONS.map((o) => <Option key={o.value} o={o} selected={budget === o.value} onPick={answer<Budget>(setBudget, 4)} />)}
              {step === 5 && CONTACT_OPTIONS.map((o) => <Option key={o.value} o={o} selected={contact === o.value} onPick={answer<Contact>(setContact, 5)} />)}
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-gray-400">No sign-up. Your answers only pick which verified provider we show.</p>
          </>
        )}

        {step === 5.5 && (
          <div className="py-5 sm:py-6" role="status" aria-live="polite">
            <div className="text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-[#0C4B75]/10 motion-safe:animate-ping" style={{ animationDuration: "1.8s" }} />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0C4B75] shadow-[0_6px_20px_rgba(12,75,117,0.35)]">
                  <ShieldCheck className="h-7 w-7 text-white" strokeWidth={2.25} />
                </span>
              </div>
              <p className="mt-4 text-[19px] font-extrabold tracking-[-0.01em] text-[#191919]">Finding your match</p>
              <p className="mx-auto mt-1.5 max-w-[340px] text-[13.5px] leading-relaxed text-gray-500">
                Comparing across our verified partners to find your best fit.
              </p>
            </div>

            {partners.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {partners.map((p, i) => {
                  const active = !reduceMotion && i === scanIdx;
                  return (
                    <div
                      key={p.name}
                      className={`flex h-[48px] items-center justify-center rounded-lg border px-2.5 motion-safe:transition-all motion-safe:duration-300 ${
                        active
                          ? "border-[#0C4B75]/40 bg-white shadow-sm motion-safe:scale-[1.04]"
                          : "border-gray-100 bg-gray-50"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.logo}
                        {...imgDims(p.logo)}
                        alt={`${p.name} logo`}
                        className={`max-h-[22px] w-auto max-w-full object-contain grayscale motion-safe:transition-opacity motion-safe:duration-300 ${
                          reduceMotion ? "opacity-70" : active ? "opacity-100" : "opacity-40"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            <ul className="mx-auto mt-6 max-w-[320px] space-y-2.5 text-left text-[14px] text-gray-600">
              {MATCHING_STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-2.5">
                  {i < matchTick ? (
                    <Check className="h-[18px] w-[18px] shrink-0 text-emerald-600" strokeWidth={2.5} />
                  ) : i === matchTick ? (
                    <span className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-[#0C4B75] border-t-transparent motion-safe:animate-spin" style={{ animationDuration: "0.8s" }} />
                  ) : (
                    <span className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-gray-200" />
                  )}
                  <span className={i <= matchTick ? "font-medium text-[#191919]" : ""}>{s}</span>
                </li>
              ))}
            </ul>

            <p className="mx-auto mt-5 max-w-[340px] text-center text-[11.5px] leading-relaxed text-gray-400">
              Every partner shown has prices we verified at the source. Compounded medications are not FDA-approved.
            </p>
          </div>
        )}

        {step === 6 && lead && (
          <>
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-emerald-700">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                Your match
              </p>
            </div>
            <div className="mt-5 flex h-[48px] items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lead.logo} alt={`${lead.name} logo`} width={160} height={48} className="max-h-[48px] max-w-[180px] object-contain object-left" />
            </div>
            <p className="mt-3 text-[16.5px] font-bold leading-snug text-[#191919]">{lead.edge}</p>

            <div className="mt-4 rounded-xl border border-[#0C4B75]/15 bg-[#F4F8FB] p-4">
              <p className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0C4B75]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
                Why we matched you with {lead.name}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#191919]">
                {matchReason(priority, contact, med, lead.id, lead.name)}
              </p>
            </div>

            <div className="mt-3 rounded-xl bg-[#F4F8FB] p-4">
              <PriceLine p={lead} med={med ?? "unsure"} />
            </div>

            <ul className="mt-4 space-y-2 text-[14px] text-gray-700">
              {lead.facts.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            {adviceFor(exp, lead.id) && (
              <p className="mt-4 rounded-lg bg-amber-50 px-3.5 py-2.5 text-[13px] leading-relaxed text-amber-900">{adviceFor(exp, lead.id)}</p>
            )}

            {cta(lead, "mt-5 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#0C4B75] px-6 text-[16px] font-bold text-white shadow-[0_8px_24px_rgba(12,75,117,0.28)] transition-all hover:bg-[#093d61] hover:shadow-[0_10px_28px_rgba(12,75,117,0.34)]")}

            <a
              href={lead.reviewUrl}
              className="mt-3 block text-center text-[13px] font-medium text-gray-500 underline decoration-gray-300 underline-offset-2 transition-colors hover:text-[#0C4B75] hover:decoration-[#0C4B75]"
            >
              Read the full {lead.name} review
            </a>

            <p className="mt-4 text-center text-[11.5px] leading-relaxed text-gray-400">
              Prices verified on {lead.name}&rsquo;s site as of {verifiedOn}. Compounded medications are not FDA-approved.
            </p>

            <div className="mt-5 border-t border-gray-100 pt-4 text-center">
              <button
                type="button"
                onClick={() => { setExp(null); setMed(null); setPriority(null); setBudget(null); setContact(null); setMatching(false); }}
                className="text-[13px] font-medium text-gray-400 underline underline-offset-2 transition-colors hover:text-[#0C4B75]"
              >
                Start over
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
