// ───── First-hand sign-up funnel screenshots (captured by us, 2026-12-03) ─────
// We walked altRx's and Eden's real public sign-up funnels ourselves on
// December 3, 2026, entering NO personal data and stopping at the first
// health-data entry screen. These figures support first-hand E-E-A-T on the
// altRx and Eden review, cost and legit pages.
//
// Rules kept here:
//   - our own screenshots, dated in every caption;
//   - captions describe exactly what the screen shows and say we entered no
//     personal data;
//   - NO price is baked into any image, so these figures can never contradict
//     the price index. Prices are stated in prose from dated reads instead;
//   - compounded semaglutide and tirzepatide are not FDA-approved.
// Files live in /public/provider-gallery/<providerId>/.

const fig = (
  src: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  provider: string,
) =>
  `<figure class="shot"><img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption} <span class="shot-src">Our screenshot of ${provider}'s sign-up funnel, captured December 3, 2026.</span></figcaption></figure>`;

export const ALTRX_SIGNUP_FIGURE = fig(
  "/provider-gallery/altrx/altrx-signup-eligibility-1203.webp",
  1440,
  880,
  "altRx consultation eligibility step headed Let's check your eligibility for GLP-1 treatment, with Height in feet and inches dropdowns, Weight and Goal Weight fields in pounds, a Next button, and a progress bar reading Start, Preliminary, Health, Details, Eligibility",
  "The first screen of altRx's consultation (altrx.com/consultation, which redirects to /v3/consultation) on December 3, 2026: it opens straight to an eligibility form headed \"Let's check your eligibility for GLP-1 treatment\" that asks for your height, current weight and goal weight, noting the numbers are used to calculate your BMI. The stepper across the top shows four stages still ahead (Preliminary, Health, Details, Eligibility), and the fine print at the foot names OpenLoop Healthcare Partners, PC as the medical provider. We observed the public funnel and entered no personal data; we stopped at this screen.",
  "altRx",
);

export const EDEN_SIGNUP_FIGURE_1 = fig(
  "/provider-gallery/eden/eden-signup-01-glp1-option-1203.webp",
  1440,
  780,
  "Eden intake step one headed Which GLP-1 option fits your goals, offering Weight loss standard dose GLP-1 and Microdose lower dose GLP-1, with a Next button",
  "Step one of Eden's intake at app.eden.health on December 3, 2026: \"Which GLP-1 option fits your goals?\" with two choices, \"Weight loss (standard dose GLP-1)\" and \"Microdose (lower dose GLP-1)\", and the note that your provider confirms what is appropriate.",
  "Eden",
);

export const EDEN_SIGNUP_FIGURE_2 = fig(
  "/provider-gallery/eden/eden-signup-02-prior-glp1-1203.webp",
  1440,
  410,
  "Eden intake step two headed Have you taken a GLP-1 medication in the past 2 months, with Yes I have and No I have not options and the examples Ozempic, Wegovy, Mounjaro, Zepbound, Saxenda",
  "Step two: \"Have you taken a GLP-1 medication in the past 2 months?\" with Yes and No answers and the examples Ozempic, Wegovy, Mounjaro, Zepbound and Saxenda.",
  "Eden",
);

export const EDEN_SIGNUP_FIGURE_3 = fig(
  "/provider-gallery/eden/eden-signup-03-bmi-1203.webp",
  1440,
  790,
  "Eden intake height and weight step headed Enter your height and weight, with height in feet and inches, weight in pounds, a BMI dial and a Next button",
  "The height-and-weight screen headed \"Enter your height and weight\", which Eden says helps your provider calculate your BMI and confirm your care plan. We observed the public funnel and entered no personal data; we stopped here.",
  "Eden",
);
