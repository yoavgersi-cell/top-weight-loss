// ───── First-publish date of every provider review ─────
// Feeds Article.datePublished on the review pages (src/components/pages/
// review-page.tsx). Schema only: the date is not shown in the page copy.
//
// Source: this repository's git history, read on Dec 5, 2026 from the full
// (unshallowed) first-parent history of main. Each date is the committer
// date (the same calendar day in UTC and in the commit's own offset) of the
// first commit on main at which all three were true:
//   1. the review entry (slug + providerId) exists in the vertical's data
//      (src/lib/config-store.ts for weight-loss, src/lib/seeds/<vertical>*.ts
//      for the others),
//   2. a reviews/[slug] route exists, and
//   3. the vertical is listed in PUBLISHED_VERTICALS (before that constant
//      existed the site was weight-loss only and everything was public).
// Where the entry sat in an unpublished skeleton first, the comment names the
// commit that first added it; the date is the commit that made it public.
// The short SHA and subject of the source commit sit beside every date.
//
// Rules:
//   - Never guess. A review with no entry here emits no datePublished, and
//     the schema check (scripts/seo-audit.mjs) then fails on it. Add the
//     date of the commit that first put the review live on main, with its
//     SHA, the same way as below.
//   - A date here never changes once set; a refresh moves
//     ReviewData.updatedAt (dateModified), not this.
//   - Reviews ported from the predecessor sites (toptrt.io, tophairloss.io,
//     edtreatmenthub.com) carry the date they first went live on this site;
//     any earlier history on those domains is not in this repository.
//
// Not emitted yet (Dec 5, 2026): the review page withholds datePublished
// while the review's dateModified (ReviewData.updatedAt) is earlier than the
// date here, because "published after modified" is an invalid pair. That is
// 16 reviews, in two groups:
//   - 13 ported reviews (trt: brightmeds, fridays, taurus, tmates; ed:
//     braverx, directmeds, dudemeds, hims, petermd, quad, shed, rexmd;
//     hair-loss: nutrafol). Their updatedAt came over from the predecessor
//     site and predates the port, so the review was first published there on
//     a date this repository cannot establish.
//   - 3 hair-loss reviews (hims, keeps, ro) whose entry was committed with an
//     updatedAt of 2026-08-18, one or two days before the commit that put
//     them live.
// Each starts emitting on its own once its updatedAt is moved by a real
// refresh, or once the operator decides how dateModified should read for
// these; nothing here should be changed to force it.
export const REVIEW_FIRST_PUBLISHED: Record<string, Record<string, string>> = {
  "weight-loss": {
    altrx: "2026-06-27", // e6609f8 Add full site: articles, reviews, SEO, CMS, and comparison pages
    embody: "2026-06-27", // e6609f8 (same commit)
    medvi: "2026-06-27", // e6609f8 (same commit)
    noom: "2026-06-27", // e6609f8 (same commit)
    ro: "2026-06-27", // e6609f8 (same commit)
    shed: "2026-06-27", // e6609f8 (same commit)
    sprout: "2026-06-27", // e6609f8 (same commit)
    sunlight: "2026-06-27", // e6609f8 (same commit)
    trimrx: "2026-06-27", // e6609f8 (same commit)
    wellmedr: "2026-06-27", // e6609f8 (same commit)
    wellorithm: "2026-06-30", // 0fc2c09 Add Wellorithm as provider #11
    directmeds: "2026-07-01", // 1b92539 Add DirectMeds provider (list only, not in ranking table)
    found: "2026-07-01", // 8f93038 Add Found and Yucca providers (list only, not in ranking table)
    yucca: "2026-07-01", // 8f93038 (same commit)
    bodybuildinghealth: "2026-07-08", // b808279 Add reviews for SynergyRX, Bodybuilding Health, and LIV Body
    livbody: "2026-07-08", // b808279 (same commit)
    skinnyrx: "2026-07-19", // 85235d7 Add SkinnyRx provider with review and quiz profile
    calibrate: "2026-08-20", // f6d0b84 SEO fixes, promo-popup system + CMS, and the long-tail content
    sequence: "2026-08-20", // f6d0b84 (same commit)
    healthrx: "2026-08-21", // 0d7c120 Add HealthRx as a weight-loss affiliate provider with full review
    bmimd: "2026-09-10", // b6329b3 Add bmiMD provider (no prices yet)
    eden: "2026-10-13", // bcba275 Eden: ranked 3rd, review page, three comparison pages
    luvo: "2026-10-25", // b8d7bf3 Add Luvo and MEDGm as weight-loss providers
    medgm: "2026-10-25", // b8d7bf3 (same commit)
    collective: "2026-11-11", // 6b42e91 Weight loss: add Collective at #3
    arbor: "2026-12-10", // Add Arbor as a weight-loss provider with review and price-index row
    snag: "2026-12-10", // Add Snag as a weight-loss provider with review and price-index row
    fridays: "2026-12-10", // Add Fridays as a weight-loss provider with review and price-index row
    pentides: "2026-12-19", // Add Pentides as a non-partner tracked provider with review and price-index row
  },
  trt: {
    // 733c408 "Publish the TRT vertical" is the commit that made the vertical
    // public; the entries were added to the unpublished skeleton earlier.
    dudemeds: "2026-08-19", // 733c408 Publish the TRT vertical; entry first added in 78259ca
    hims: "2026-08-19", // 733c408 Publish the TRT vertical; entry first added in 78259ca
    maleexcel: "2026-08-19", // 733c408 Publish the TRT vertical; entry first added in 78259ca
    maximus: "2026-08-19", // 733c408 Publish the TRT vertical; entry first added in dca2ddb
    petermd: "2026-08-19", // 733c408 Publish the TRT vertical; entry first added in 78259ca
    // In the skeleton from 686f3d2 / dca2ddb, dropped in 78259ca before the
    // vertical was public, re-added in 8529a48 (#138) after it was.
    fountain: "2026-08-19", // 8529a48 Add TRT articles and competitor comparisons (#138)
    hone: "2026-08-19", // 8529a48 (same commit)
    marek: "2026-08-19", // 8529a48 (same commit)
    "medvi-quad": "2026-08-30", // d207ed5 Medvi QUAD joins the TRT vertical: ranked provider + review
    brightmeds: "2026-10-22", // 966a356 Fold the toptrt.io content into the TRT vertical (#471)
    fridays: "2026-10-22", // 966a356 (same commit)
    taurus: "2026-10-22", // 966a356 (same commit)
    tmates: "2026-10-22", // 966a356 (same commit)
  },
  ed: {
    braverx: "2026-10-21", // 3d2ba19 Add the ED vertical at /ed, ported from edtreatmenthub.com (#468)
    directmeds: "2026-10-21", // 3d2ba19 (same commit)
    dudemeds: "2026-10-21", // 3d2ba19 (same commit)
    hims: "2026-10-21", // 3d2ba19 (same commit)
    petermd: "2026-10-21", // 3d2ba19 (same commit)
    quad: "2026-10-21", // 3d2ba19 (same commit)
    shed: "2026-10-21", // 3d2ba19 (same commit)
    rexmd: "2026-10-31", // d0157e7 ED: "TreatmentsHub.com | Erectile Dysfunction" logo; Rex MD
    rugiet: "2026-11-22", // 80b6736 ED: add Rugiet as the 3rd ranked provider (#662)
  },
  "hair-loss": {
    happyhead: "2026-08-18", // f9ea7b0 Launch the hair-loss vertical (Maximus + Happy Head) (#120); entry first added in ebf4d74 (unpublished skeleton)
    maximus: "2026-08-18", // f9ea7b0 (same commit)
    // hims and keeps were in the unpublished skeleton (ebf4d74), dropped at
    // launch (f9ea7b0) and re-added by the commits below.
    hims: "2026-08-19", // dfe91a1 Add Hims vs Maximus and Hims vs Happy Head comparisons (#127)
    keeps: "2026-08-20", // f6d0b84 SEO fixes, promo-popup system + CMS, and the long-tail content
    ro: "2026-08-20", // f6d0b84 (same commit)
    petermd: "2026-08-24", // b6ef174 PeterMD joins the hair-loss ranking + product schema enrichment
    nutrafol: "2026-10-22", // cadf74a Fold the tophairloss.io leftovers into the hair-loss vertical
  },
  "online-therapy": {
    betterhelp: "2026-08-28", // 48ce9f7 Online Therapy vertical launches: BetterHelp, Talkspace, Headspace, Talkiatry
    headspace: "2026-08-28", // 48ce9f7 (same commit)
    talkiatry: "2026-08-28", // 48ce9f7 (same commit)
    talkspace: "2026-08-28", // 48ce9f7 (same commit)
  },
  hrt: {
    gala: "2026-08-23", // fd6952b Launch the HRT vertical with 7 providers
    midi: "2026-08-23", // fd6952b Launch the HRT vertical with 7 providers; entry first added in 686f3d2 (unpublished skeleton)
    winona: "2026-08-23", // fd6952b (same commit)
  },
  "hearing-aids": {
    audien: "2026-08-24", // 2ad4f66 Launch the Hearing Aids vertical with Audien and Oricle (#174)
    oricle: "2026-08-24", // 2ad4f66 (same commit)
  },
};

/** YYYY-MM-DD the review first went live on main, or undefined when it was never established. */
export function reviewFirstPublished(vertical: string, slug: string): string | undefined {
  return REVIEW_FIRST_PUBLISHED[vertical]?.[slug];
}
