"use client";

// The one client island on /contribute. It builds a plain-text pitch from the
// fields and lets the person open a prefilled email draft or copy the text.
// There is no backend and no account: the pitch reaches us only when the person
// actually sends the email. We never claim a pitch was submitted.

import { useMemo, useRef, useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import { CONTRIBUTE_EMAIL, TRACK_OPTIONS, CATEGORY_OPTIONS } from "@/data/contribute-content";
import { trackContribute } from "@/lib/analytics";

interface Fields {
  name: string;
  role: string;
  org: string;
  location: string;
  credential: string;
  track: string;
  category: string;
  topic: string;
  context: string;
}

const EMPTY: Fields = {
  name: "",
  role: "",
  org: "",
  location: "",
  credential: "",
  track: TRACK_OPTIONS[0],
  category: CATEGORY_OPTIONS[0],
  topic: "",
  context: "",
};

function buildPitch(f: Fields): string {
  const lines = [
    "Treatments Hub contributor pitch",
    "",
    `Name: ${f.name || "(not given)"}`,
    `Professional role: ${f.role || "(not given)"}`,
    `Practice or organization: ${f.org || "(not given)"}`,
    `City and state: ${f.location || "(not given)"}`,
    `Credential or professional profile: ${f.credential || "(not given)"}`,
    `Contribution track: ${f.track}`,
    `Healthcare category: ${f.category}`,
    "",
    "Proposed topic or research question:",
    f.topic || "(not given)",
  ];
  if (f.context.trim()) {
    lines.push("", "Additional context:", f.context.trim());
  }
  lines.push(
    "",
    "I understand submissions are subject to editorial acceptance.",
  );
  return lines.join("\n");
}

const labelCls = "block text-[13px] font-semibold text-[#191919]";
const inputCls =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-[14px] text-[#191919] outline-none focus:border-[#3B7CE0] focus:ring-1 focus:ring-[#3B7CE0]";

export function PitchBuilder() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [copied, setCopied] = useState(false);
  // Funnel flags: start and complete fire at most once each. No PII is ever
  // sent - only the fixed track/category select labels (a closed enum).
  const started = useRef(false);
  const completed = useRef(false);

  const pitch = useMemo(() => buildPitch(f), [f]);

  const subject = f.topic.trim()
    ? `Contributor pitch: ${f.topic.trim().slice(0, 80)}`
    : "Contributor pitch for Treatments Hub";
  const mailto = `mailto:${CONTRIBUTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(pitch)}`;

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.value;
    if (!started.current) {
      started.current = true;
      trackContribute("contribute_pitch_start");
    }
    if (k === "track") trackContribute("contribute_track_select", { track: value });
    setF((prev) => {
      const next = { ...prev, [k]: value };
      // "Complete" = the key fields a usable pitch needs are present (once).
      if (!completed.current && next.name.trim() && next.role.trim() && next.topic.trim()) {
        completed.current = true;
        trackContribute("contribute_pitch_complete", { track: next.track, category: next.category });
      }
      return next;
    });
  };

  const copy = async () => {
    trackContribute("contribute_copy_pitch", { track: f.track, category: f.category });
    try {
      await navigator.clipboard.writeText(pitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="pb-name">Name</label>
          <input id="pb-name" className={inputCls} value={f.name} onChange={set("name")} autoComplete="name" />
        </div>
        <div>
          <label className={labelCls} htmlFor="pb-role">Professional role</label>
          <input id="pb-role" className={inputCls} value={f.role} onChange={set("role")} placeholder="e.g. Registered Dietitian" />
        </div>
        <div>
          <label className={labelCls} htmlFor="pb-org">Practice or organization (optional)</label>
          <input id="pb-org" className={inputCls} value={f.org} onChange={set("org")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="pb-loc">City and state (optional)</label>
          <input id="pb-loc" className={inputCls} value={f.location} onChange={set("location")} placeholder="e.g. Austin, TX" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="pb-cred">Credential or professional profile</label>
          <input id="pb-cred" className={inputCls} value={f.credential} onChange={set("credential")} placeholder="e.g. RD, RDN - or a link to your LinkedIn / institutional page" />
        </div>
        <div>
          <label className={labelCls} htmlFor="pb-track">Contribution track</label>
          <select id="pb-track" className={inputCls} value={f.track} onChange={set("track")}>
            {TRACK_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="pb-cat">Healthcare category</label>
          <select id="pb-cat" className={inputCls} value={f.category} onChange={set("category")}>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="pb-topic">Proposed topic or research question</label>
          <input id="pb-topic" className={inputCls} value={f.topic} onChange={set("topic")} placeholder="The specific question or article you want to write about" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="pb-context">Anything else (optional)</label>
          <textarea id="pb-context" rows={3} className={inputCls} value={f.context} onChange={set("context")} placeholder="Relevant experience, a draft or outline, timing, or how you would like to help." />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={mailto}
          onClick={() => trackContribute("contribute_email_draft_open", { track: f.track, category: f.category })}
          className="inline-flex h-[44px] items-center gap-2 rounded-lg bg-[#3B7CE0] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#2f68c0]"
        >
          <Mail className="h-4 w-4" strokeWidth={2.2} />
          Open email draft
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-[44px] items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 text-[14px] font-bold text-[#191919] transition-colors hover:border-[#3B7CE0] hover:text-[#3B7CE0]"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.4} /> : <Copy className="h-4 w-4" strokeWidth={2.2} />}
          {copied ? "Copied" : "Copy pitch"}
        </button>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-gray-500">
        Opening a draft does not submit anything. Your pitch reaches us only when you send the email. Submissions are
        subject to editorial acceptance. You can also email us directly at{" "}
        <a href={`mailto:${CONTRIBUTE_EMAIL}`} className="font-semibold text-[#0C4B75] hover:underline">{CONTRIBUTE_EMAIL}</a>.
      </p>

      <div className="mt-5">
        <p className="mb-1.5 text-[12px] font-bold uppercase tracking-wider text-gray-400">Your pitch, as plain text</p>
        <pre className="max-h-[320px] overflow-auto whitespace-pre-wrap rounded-lg border border-gray-200 bg-gray-50 p-4 text-[13px] leading-[1.6] text-gray-700">{pitch}</pre>
      </div>
    </div>
  );
}
