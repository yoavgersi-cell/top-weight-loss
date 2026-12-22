"use client";

import { useState, useEffect, useMemo } from "react";
import { Check, Lock, ShieldCheck, Timer, Search, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { trackOnce, trackEvent } from "@/lib/analytics";
import { ProviderCta } from "@/components/provider-cta";
import { captureClickId, withClickId } from "@/lib/click-id";
import type { SiteConfig, Provider, QuizConfig, QuizQuestion } from "@/lib/config";
import { imgDims } from "@/lib/image-dims";

// Simplify footer on quiz pages - hide disclosure & nav, keep copyright
function HideChrome() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    // Hide footer disclosure & nav, and header nav
    const disclosure = footer.querySelector("p:has(strong)");
    const footerNav = footer.querySelector("nav");
    const headerNav = document.querySelector("header nav");
    const hamburger = document.querySelector("header button");
    if (disclosure) (disclosure as HTMLElement).style.display = "none";
    if (footerNav) (footerNav as HTMLElement).style.display = "none";
    if (headerNav) (headerNav as HTMLElement).style.display = "none";
    if (hamburger) (hamburger as HTMLElement).style.display = "none";
    return () => {
      if (disclosure) (disclosure as HTMLElement).style.display = "";
      if (footerNav) (footerNav as HTMLElement).style.display = "";
      if (headerNav) (headerNav as HTMLElement).style.display = "";
      if (hamburger) (hamburger as HTMLElement).style.display = "";
    };
  }, []);
  return null;
}

// ───── Result pool and routing (operator decision, Dec 22, 2026) ─────
// This page shows exactly ONE matched provider, drawn only from these three.
// The winner is computed in-component from the visitor's own answers so it is
// deterministic and never depends on the CMS ranking order. Every fact below
// is from the verified provider records (products.json highlights and the
// dated review copy); nothing here is a score, a rating or a rank.
const LINK_PREFIX = "/weight-loss";
type MatchId = "wellmedr" | "eden" | "embody";

// The monthly-budget question, added in-component (mirrors the native funnel's
// price bands) so routing to welludr on cost has an honest basis. It is spliced
// into the CMS question list just before the final "state" step, so the
// "Question X of N" counter picks it up automatically.
const BUDGET_QUESTION: QuizQuestion = {
  id: "budget",
  title: "What monthly budget are you working with?",
  subtitle: "This helps us match you to a plan that actually fits.",
  type: "cards",
  options: [
    { label: "Under <strong>$100</strong> a month", value: "under_100" },
    { label: "<strong>$100 to $250</strong> a month", value: "100_250" },
    { label: "<strong>$250+</strong> a month", value: "250_plus" },
    { label: "<strong>Not sure yet</strong>", value: "not_sure" },
  ],
};

// Answers → one provider. Each signal is a vote for the provider whose verified
// record matches it: welludr for the lowest verified price (semaglutide from
// $35/mo), Eden for clinician-guided care with 24/7 human support, embody for a
// flat monthly program with free expedited delivery and a refund if not
// approved. Ties default to embody (the page default). All three are reachable.
function pickWinner(priority: string, budget: string): MatchId {
  const score: Record<MatchId, number> = { wellmedr: 0, eden: 0, embody: 0 };

  // Budget - the honest money signal.
  if (budget === "under_100") score.wellmedr += 3; // only welludr verifiably reaches ~$35/mo
  else if (budget === "100_250") score.eden += 2; // Eden's flat $99-$129
  else if (budget === "250_plus") score.embody += 1;

  // What matters most.
  if (priority === "cost") score.wellmedr += 3;
  else if (priority === "medical") score.eden += 3; // clinician-guided + 24/7 human support
  else if (priority === "personalized") score.eden += 2; // personalized human support
  else if (priority === "online") score.embody += 3; // flat rate, portal, fast free delivery

  // Highest score wins; embody breaks ties (page default), then eden, then welludr.
  const order: MatchId[] = ["embody", "eden", "wellmedr"];
  return order.reduce((best, id) => (score[id] > score[best] ? id : best), order[0]);
}

// A short, honest "why" line for the result. The driver clause reflects the
// signal that actually chose the winner (see pickWinner above), and the fit
// clause names only facts the provider publishes.
function driverPhrase(winner: MatchId, priority: string, budget: string): string {
  if (winner === "wellmedr") {
    return budget === "under_100"
      ? "you are keeping your monthly spend under $100"
      : "the lowest monthly cost matters most to you";
  }
  if (winner === "eden") {
    if (priority === "medical") return "you want doctor-guided care";
    if (priority === "personalized") return "you want care personalized to you";
    return "you want a flat, around-$100 price with real human support";
  }
  // embody
  return priority === "online"
    ? "you want fast, fully online treatment"
    : "you want a simple flat monthly program with fast, free delivery";
}

function providerFit(winner: MatchId, name: string): string {
  if (winner === "wellmedr") {
    return `${name} has the lowest verified price of the three - compounded semaglutide from $35 a month and tirzepatide from $65 a month, the same at every dose (promotional prices read on its site, Nov 26, 2026)`;
  }
  if (winner === "eden") {
    return `${name} says it offers clinician-guided care with 24/7 real human support and a free assessment that takes about three minutes, at one flat price of $99 a month for semaglutide and $129 for tirzepatide, the same at every dose (read on Eden's site, Nov 26, 2026)`;
  }
  return `${name} offers a flat monthly rate with free expedited delivery and licensed doctors, and refunds the unused portion if a clinician does not approve you (refund policy, Aug 25, 2026)`;
}

const MATCHING_STEPS = ["Checking verified prices", "Comparing support and delivery", "Matching your answers"];

export default function FindYourMatchPage() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [step, setStep] = useState(-1); // -1 = welcome
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"welcome" | "quiz" | "loading" | "results">("welcome");
  const [matchTick, setMatchTick] = useState(0);
  const [scanIdx, setScanIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"forward" | "back">("forward");
  const [phaseTransitioning, setPhaseTransitioning] = useState(false);
  const [winner, setWinner] = useState<MatchId | null>(null);
  // Read any ad click id once on the client so the affiliate link carries it.
  const [click] = useState<{ id: string; source: string } | null>(() => captureClickId());

  useEffect(() => {
    fetch("/api/public-config")
      .then((r) => r?.json())
      .then((d) => { if (d && !d.error) setConfig(d); })
      .catch(() => null);
  }, []);

  const quiz: QuizConfig | null = config?.quiz ?? null;

  // Effective questions = CMS questions with the budget question spliced in
  // just before the final "state" step. The counter reads this length.
  const questions = useMemo<QuizQuestion[]>(() => {
    const base = quiz?.questions ?? [];
    if (base.length === 0) return base;
    if (base.some((q) => q.id === "budget")) return base;
    const stateIdx = base.findIndex((q) => q.type === "dropdown");
    const at = stateIdx >= 0 ? stateIdx : base.length;
    return [...base.slice(0, at), BUDGET_QUESTION, ...base.slice(at)];
  }, [quiz]);

  const currentQ = step >= 0 ? questions[step] : null;
  const totalSteps = questions.length;
  const progress = totalSteps > 0 && step >= 0 ? 20 + (step / Math.max(totalSteps - 1, 1)) * 80 : 0;

  // Scanning animation + checklist ticks during the loading beat.
  useEffect(() => {
    if (phase !== "loading") return;
    const logoCount = (quiz?.loadingScreen?.providerLogos ?? []).length || 1;
    const steps = setInterval(() => setMatchTick((n) => n + 1), 820);
    const sweep = setInterval(() => setScanIdx((n) => (n + 1) % logoCount), 300);
    const done = setTimeout(() => calculateResult(), 2600);
    return () => { clearInterval(steps); clearInterval(sweep); clearTimeout(done); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function handleSelect(value: string) {
    if (!currentQ) return;
    const next = { ...answers, [currentQ.id]: value };
    setAnswers(next);
    trackEvent("QuizStep", { step_name: currentQ.id, step_number: step + 1, answer: value });

    if (currentQ.type === "cards") {
      setTimeout(() => {
        if (step < totalSteps - 1) {
          transitionTo(() => setStep(step + 1));
        } else {
          startLoading();
        }
      }, 320);
    }
  }

  function transitionTo(advance: () => void, direction: "forward" | "back" = "forward") {
    setSlideDirection(direction);
    setTransitioning(true);
    setTimeout(() => {
      advance();
      setTimeout(() => setTransitioning(false), 30);
    }, 260);
  }

  function startLoading() {
    setPhaseTransitioning(true);
    setTimeout(() => {
      setMatchTick(0);
      setScanIdx(0);
      setPhase("loading");
      setTimeout(() => setPhaseTransitioning(false), 30);
    }, 260);
  }

  function calculateResult() {
    const priority = answers["priority"] || "";
    const budget = answers["budget"] || "";
    const w = pickWinner(priority, budget);
    setWinner(w);
    setPhase("results");
    trackEvent("CompleteMatch", { provider: w, priority, budget });
    trackOnce("Lead");
  }

  if (!config || !quiz) {
    return (
      <>
        <HideChrome />
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0C4B75]" />
        </div>
      </>
    );
  }

  // ========== WELCOME ==========
  if (phase === "welcome") {
    const badgeIcons = [Lock, ShieldCheck, Timer];
    const badgeLabels = ["One personalized match", "Verified providers", "Takes about a minute"];

    return (
      <>
        <HideChrome />
        <div className={`min-h-[70vh] bg-gradient-to-b from-white to-[#F2F6F9] px-5 py-12 sm:py-24 transition-all duration-[280ms] ease-out ${phaseTransitioning ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"}`}>
          <div className="mx-auto w-full max-w-[560px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C4B75]/15 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#0C4B75] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
              Free provider match
            </span>
            <h1 className="mt-5 text-[30px] font-extrabold leading-[1.12] text-[#191919] sm:text-[46px]">
              Find your best weight loss provider
            </h1>
            <p className="mx-auto mt-4 max-w-[440px] text-[16px] font-[450] leading-[1.55] text-gray-500 sm:text-[20px]">
              Answer a few quick questions and we will match you with the one provider that best fits your goals, budget and preferences.
            </p>

            <button
              onClick={() => {
                setPhaseTransitioning(true);
                trackOnce("StartMatch");
                setTimeout(() => {
                  setPhase("quiz");
                  setStep(0);
                  setTimeout(() => setPhaseTransitioning(false), 30);
                }, 280);
              }}
              className="mt-9 inline-flex h-[52px] w-full max-w-[300px] items-center justify-center gap-2 rounded-xl bg-[#0C4B75] text-[16px] font-bold text-white shadow-lg shadow-[#0C4B75]/20 transition-all hover:bg-[#093d61] hover:shadow-xl sm:h-[56px] sm:w-auto sm:px-14 sm:text-[18px]"
            >
              {quiz.welcomeCta || "Find my match"}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </button>

            <div className="mt-10 flex items-center justify-center gap-8 sm:gap-12">
              {badgeLabels.map((label, i) => {
                const Icon = badgeIcons[i];
                return (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <Icon className="h-[20px] w-[20px] text-[#0C4B75]/70 sm:h-[24px] sm:w-[24px]" strokeWidth={1.75} />
                    <span className="text-[11px] font-medium text-gray-500 sm:text-[13px]">{label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-14 sm:mt-16">
              <p className="mb-4 text-[12px] font-medium uppercase tracking-wider text-gray-400">
                Comparing verified providers including
              </p>
              <div className="flex items-center justify-center gap-6 sm:gap-8">
                {(config.ranking.providerOrder
                  .map((id) => config.providers.find((p) => p.id === id))
                  .filter(Boolean) as Provider[])
                  .slice(0, 6)
                  .map((p) => (
                    <div key={p.id} className="hidden h-[22px] w-[64px] items-center justify-center first:flex [&:nth-child(-n+4)]:flex sm:h-[40px] sm:w-[130px] sm:[&:nth-child(-n+6)]:flex">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.logo}
                        {...imgDims(p.logo)}
                        alt={p.name}
                        className="max-h-full max-w-full object-contain opacity-45 grayscale"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ========== LOADING ==========
  if (phase === "loading") {
    const logoIds = quiz.loadingScreen?.providerLogos ?? [];
    const logos = logoIds
      .map((id) => config.providers.find((p) => p.id === id))
      .filter(Boolean) as Provider[];

    return (
      <>
        <HideChrome />
        <div className={`flex min-h-[70vh] flex-col items-center justify-center bg-gradient-to-b from-white to-[#F2F6F9] px-6 transition-all duration-[280ms] ease-out ${phaseTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
          <div className="w-full max-w-[420px] rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-8" role="status" aria-live="polite">
            <div className="text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-[#0C4B75]/10 motion-safe:animate-ping" style={{ animationDuration: "1.8s" }} />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0C4B75]">
                  <ShieldCheck className="h-7 w-7 text-white" strokeWidth={2.25} />
                </span>
              </div>
              <p className="mt-4 text-[20px] font-extrabold tracking-[-0.01em] text-[#191919]">
                {quiz.loadingScreen?.headline ?? "Finding your match"}
              </p>
              <p className="mx-auto mt-1.5 max-w-[320px] text-[13.5px] leading-relaxed text-gray-500">
                Comparing across verified providers to find your single best fit.
              </p>
            </div>

            {logos.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {logos.map((p, i) => {
                  const active = i === scanIdx;
                  return (
                    <div
                      key={p.id}
                      className={`flex h-[46px] items-center justify-center rounded-lg border px-2.5 motion-safe:transition-all motion-safe:duration-300 ${
                        active ? "border-[#0C4B75]/40 bg-white shadow-sm motion-safe:scale-[1.04]" : "border-gray-100 bg-gray-50"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.logo}
                        {...imgDims(p.logo)}
                        alt={p.name}
                        className={`max-h-[22px] w-auto max-w-full object-contain grayscale motion-safe:transition-opacity motion-safe:duration-300 ${active ? "opacity-100" : "opacity-40"}`}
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
              Every provider shown has prices we verified at the source. Compounded medications are not FDA-approved.
            </p>
          </div>
        </div>
      </>
    );
  }

  // ========== RESULT (single provider) ==========
  if (phase === "results" && winner) {
    const provider = config.providers.find((p) => p.id === winner);
    if (provider) {
      const priority = answers["priority"] || "";
      const budget = answers["budget"] || "";
      const reviewHref = `${LINK_PREFIX}/reviews/${provider.id}`;
      // Live affiliate link when we have one; otherwise fall back to the review
      // page (embody's seed link is "#" locally; the real link lives in the
      // production CMS blob, where this resolves to the live affiliate URL).
      const ctaHref = provider.affiliateUrl && provider.affiliateUrl !== "#"
        ? withClickId(provider.affiliateUrl, click)
        : reviewHref;

      return (
        <>
          <HideChrome />
          <div className="min-h-[70vh] bg-gradient-to-b from-white to-[#F2F6F9] py-10 sm:py-16 animate-[fadeSlideUp_0.5s_ease-out]">
            <div className="mx-auto max-w-[640px] px-4">
              <div className="mb-5 text-center">
                <h1 className="text-[26px] font-extrabold text-[#191919] sm:text-[32px]">
                  {quiz.resultsTitle || "Your best match"}
                </h1>
                <p className="mt-2 text-[14px] text-gray-500 sm:text-[16px]">
                  Based on your answers, this is the provider that fits you best.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_10px_40px_rgba(12,75,117,0.08)]">
                <div className="h-1.5 w-full bg-[#0C4B75]" />
                <div className="p-5 sm:p-7">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-wider text-emerald-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    Your match
                  </p>

                  <div className="mt-4 flex h-[48px] items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={provider.logo}
                      {...imgDims(provider.logo)}
                      alt={`${provider.name} logo`}
                      className="max-h-[48px] max-w-[180px] object-contain object-left"
                    />
                  </div>

                  <p className="mt-3 text-[16px] font-bold leading-snug text-[#191919]">{provider.tagline}</p>

                  <div className="mt-4 rounded-xl border border-[#0C4B75]/15 bg-[#F4F8FB] p-4">
                    <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#0C4B75]">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
                      Why we matched you with {provider.name}
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#191919]">
                      You told us {driverPhrase(winner, priority, budget)}. Of the three providers we compared, {providerFit(winner, provider.name)}.
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2 text-[14px] text-gray-700">
                    {provider.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ProviderCta
                    href={ctaHref}
                    providerName={provider.name}
                    providerSlug={provider.id}
                    position={1}
                    pageType="quiz_results"
                    sourceFlow="matching_flow"
                    placement="quiz_result"
                    className="mt-6 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#0C4B75] px-6 text-[16px] font-bold text-white shadow-lg shadow-[#0C4B75]/20 transition-colors hover:bg-[#093d61]"
                  >
                    {provider.ctaText || "View plan"} at {provider.name}
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </ProviderCta>

                  <div className="mt-3 text-center">
                    <a
                      href={reviewHref}
                      className="text-[13px] font-medium text-gray-500 underline underline-offset-2 hover:text-[#0C4B75]"
                    >
                      Read the full {provider.name} review
                    </a>
                  </div>
                </div>
              </div>

              <p className="mx-auto mt-5 max-w-[520px] text-center text-[11.5px] leading-relaxed text-gray-400">
                We may earn a commission if you sign up through our link. It never changes our rankings or who we show you. Compounded medications are not FDA-approved.
              </p>

              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => { setAnswers({}); setWinner(null); setStep(0); setPhase("quiz"); }}
                  className="text-[13px] font-medium text-gray-500 underline underline-offset-2 hover:text-[#0C4B75]"
                >
                  Start over
                </button>
              </div>
            </div>
          </div>
        </>
      );
    }
  }

  // ========== QUIZ ==========
  const isDropdown = currentQ?.type === "dropdown";

  return (
    <>
      <HideChrome />
      <div className={`min-h-[70vh] bg-gradient-to-b from-white to-[#F2F6F9] px-4 py-5 sm:py-16 transition-all duration-[280ms] ease-out ${phaseTransitioning ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"}`}>
        <div className="mx-auto max-w-[640px]">
          {/* Progress */}
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[4px] flex-1 rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-[#0C4B75] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="shrink-0 text-[11px] font-semibold text-gray-400 sm:text-[12px]">
              Question {step + 1} of {totalSteps}
            </span>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white px-5 py-6 shadow-[0_6px_24px_rgba(0,0,0,0.07)] sm:px-10 sm:py-9">
            <div className={`transition-all duration-[260ms] ease-out ${
              transitioning
                ? slideDirection === "forward"
                  ? "opacity-0 -translate-x-6"
                  : "opacity-0 translate-x-6"
                : "opacity-100 translate-x-0"
            }`}>
              {step > 0 && (
                <button onClick={() => transitionTo(() => setStep(step - 1), "back")} className="mb-3 text-[12px] font-medium text-gray-400 hover:text-gray-600 sm:text-[13px]">
                  &larr; Back
                </button>
              )}

              <h2 className="text-[21px] font-bold leading-snug text-[#191919] sm:text-[28px]">{currentQ?.title}</h2>
              <p className="mt-1.5 text-[15px] text-gray-400 sm:text-[16px]">{currentQ?.subtitle}</p>

              {currentQ?.type === "cards" && (
                <div className="mt-5 space-y-2">
                  {currentQ.options.map((opt) => {
                    const isSelected = answers[currentQ.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleSelect(opt.value)}
                        className={`flex w-full items-center rounded-xl border-[1.5px] px-4 py-3 text-left text-[16px] font-medium transition-all duration-200 sm:px-5 sm:py-3.5 sm:text-[17px] active:scale-[0.99] ${
                          isSelected
                            ? "border-[#0C4B75] bg-[#0C4B75]/[0.04] text-[#191919] shadow-sm"
                            : "border-gray-200 bg-[#fafbfc] text-gray-800 hover:border-[#0C4B75]/40"
                        }`}
                      >
                        <span
                          className={`mr-3 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-all duration-200 ${
                            isSelected ? "border-[#0C4B75] bg-[#0C4B75]" : "border-gray-300"
                          }`}
                        >
                          {isSelected && <span className="h-[6px] w-[6px] rounded-full bg-white" />}
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: opt.label }} />
                      </button>
                    );
                  })}
                </div>
              )}

              {isDropdown && (
                <>
                  <StatePickerInline
                    options={currentQ?.options || []}
                    selected={answers[currentQ?.id || ""] || ""}
                    onSelect={(v) => setAnswers((prev) => ({ ...prev, [currentQ!.id]: v }))}
                  />
                  <button
                    onClick={() => startLoading()}
                    disabled={!answers[currentQ?.id || ""]}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C4B75] py-3.5 text-[16px] font-bold text-white transition-all hover:bg-[#093d61] disabled:opacity-40 sm:mt-5 sm:py-4 sm:text-[18px]"
                  >
                    See my match
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-[12px] text-gray-400">
            No sign-up. Your answers only pick which verified provider we show you.
          </p>
        </div>
      </div>
    </>
  );
}

function StatePickerInline({
  options,
  selected,
  onSelect,
}: {
  options: { label: string; value: string }[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const selectedLabel = options.find((o) => o.value === selected)?.label || "";

  const filtered = useMemo(() => {
    if (!search) return options;
    const q = search.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [search, options]);

  return (
    <div className="mt-5">
      <div className="relative mb-3">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={1.5} />
        <input
          type="text"
          placeholder={selected ? selectedLabel : "Search your state..."}
          value={search}
          onChange={(e) => { setSearch(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-[14px] placeholder-gray-400 focus:border-[#0C4B75] focus:bg-white focus:outline-none sm:py-3 sm:text-[15px] ${
            selected && !search ? "border-[#0C4B75] bg-[#0C4B75]/5 text-[#0C4B75] font-medium" : "border-gray-200 bg-[#fafbfc] text-gray-800"
          }`}
        />
      </div>

      {isOpen && (
        <div className="max-h-[160px] overflow-y-auto rounded-xl border border-gray-200 bg-white sm:max-h-[200px]">
          {filtered.map((opt) => {
            const isActive = selected === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => { onSelect(opt.value); setIsOpen(false); setSearch(""); }}
                className={`flex w-full items-center gap-3 border-b border-gray-100 px-4 py-2.5 text-left text-[14px] font-medium transition-colors last:border-0 sm:px-5 sm:py-3 sm:text-[15px] ${
                  isActive ? "bg-[#0C4B75]/5 text-[#0C4B75]" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <MapPin className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-[#0C4B75]" : "text-gray-400"}`} strokeWidth={1.5} />
                {opt.label}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="px-4 py-6 text-center text-[13px] text-gray-400">No states found</p>
          )}
        </div>
      )}
    </div>
  );
}
