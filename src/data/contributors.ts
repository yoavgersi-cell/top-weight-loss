// ───── Expert contributor network ─────
// Code-authoritative contributor profiles for the /contribute recruitment page
// and the /contributors directory. A CONTRIBUTOR IS NOT A MEDICAL REVIEWER:
// reviewers (src/data/reviewers.ts) check medical statements and carry a dated
// "Reviewed for medical accuracy" byline; contributors write bylined articles,
// give quoted expert commentary, or collaborate on research. Never move a
// contributor into the reviewer record, or vice versa, and never describe a
// quoted expert as having "reviewed" a page.
//
// House rules for this file:
//   - Every credential, role and affiliation is exactly as supplied and
//     verified by the contributor. Nothing is added, upgraded or inferred.
//   - `affiliation` appears only when it is verifiable; leave it undefined
//     otherwise. Never fabricate an employer, title or link.
//   - `verified` is true only once the editorial team has checked the person's
//     credentials against a primary source (license registry, institutional
//     page, or an identity + credential document the person supplied).
//   - We have NO contributors yet. CONTRIBUTORS stays empty until a real,
//     verified person is added. Do not seed placeholders or examples.

import { HUB_ORIGIN } from "./reviewers";

export { HUB_ORIGIN };

/** A single published piece by a contributor (internal or external). */
export interface ContributorContribution {
  title: string;
  /** Absolute or site-relative URL to the published piece. */
  url: string;
  /** Where it ran, e.g. "Treatments Hub" or a journal/outlet name. */
  outlet: string;
  /** Publication date, YYYY-MM-DD, when known. */
  date?: string;
}

/** A research project the contributor took part in, described factually. */
export interface ContributorResearch {
  /** What the contributor did, in plain words (no co-authorship claims). */
  role: string;
  /** The asset or project, e.g. "GLP-1 Price & Trust Index". */
  project: string;
  /** Optional site-relative link to the asset. */
  url?: string;
}

export interface Contributor {
  id: string;
  slug: string;
  /** Plain name, no suffixes. */
  name: string;
  /** Post-nominal letters in display order, e.g. ["RD", "MPH"]. Verified only. */
  credentials: string[];
  /** Professional role in plain words, e.g. "Registered Dietitian". */
  role: string;
  /** Verifiable employer or practice. Omit entirely when not verifiable. */
  affiliation?: string;
  /** City and state, e.g. "Austin, TX". Optional. */
  location?: string;
  /** 40-80 words, third person, what this person is and writes about. */
  bio: string;
  /** Topics the person contributes on, e.g. ["GLP-1 medications", "nutrition"]. */
  expertise: string[];
  /** Bylined articles or quoted pieces published on or off the site. */
  contributions: ContributorContribution[];
  /** Research assets the person has contributed to. */
  research: ContributorResearch[];
  /** Public professional profiles (LinkedIn, ORCID, institutional page). */
  sameAs?: string[];
  /** True only after the editorial team verifies credentials at the source. */
  verified: boolean;
  /** Month the contributor joined the network, YYYY-MM. */
  since?: string;
}

// No contributors yet. The network launched on the date in the /contribute
// page's PUBLISHED constant; this array is filled only with real, verified
// people. An empty array renders the directory's professional empty state.
export const CONTRIBUTORS: Contributor[] = [];

export function getContributor(slug: string): Contributor | undefined {
  return CONTRIBUTORS.find((c) => c.slug === slug);
}

export function contributorUrl(c: Contributor): string {
  return `${HUB_ORIGIN}/contributors/${c.slug}`;
}

export function contributorPath(c: Contributor): string {
  return `/contributors/${c.slug}`;
}

export function contributorDisplayName(c: Contributor): string {
  return c.credentials.length ? `${c.name}, ${c.credentials.join(", ")}` : c.name;
}
