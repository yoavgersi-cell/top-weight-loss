import type { ArticleData } from "../../config";

// ───── The Medicare gap in menopause telehealth (Dec 28, 2026) ─────
// Flagship investigative narrative built on our own Menopause Access Index
// (src/lib/menopause-access-index.ts, operator reads 2026-12-24 / 2026-12-25).
// Headline finding: of the 18 DTC menopause/HRT telehealth PRESCRIBING
// providers in the index, 0 accept Original (traditional) Medicare; 1 (Elektra)
// bills any Medicare at all, and only select plans in ~6 states; 2 (Maven,
// PlushCare) take Medicare Advantage but refuse Original Medicare; 2 bill any
// Medicaid. The fair frame (load-bearing): this is a CHANNEL gap, not a
// coverage gap. Original Medicare covers menopause office visits (Part B) and
// HRT drugs (Part D) through a participating clinician/pharmacy. Baik 2024
// (Menopause) is the proof Part D pays for HRT (65+ HT use 11.4%->5.5%,
// 2007->2020). Every figure traces to the evidence file or the index.
// NOT medical advice. Dr. B. Dolapihilla, MBBS, reviewed the clinical lines on
// 2026-12-28 and returned corrections (Original Medicare = Parts A+B with Part D
// obtained separately; medically necessary Part B framing; Part D formulary/
// formulation/tier/prior-auth; 20% coinsurance only when assignment accepted;
// compounded ingredients may qualify for Part D; dropped the "cheaper" price
// comparison; corrected the opt-out/private-contract rule; added individualised
// risk-benefit, age-60/10-year and no-automatic-stop-at-65 guidance, the
// compounded transdermal progesterone endometrial-protection caution, the
// vaginal-estrogen-no-progestogen point, the Feb 2026 FDA labelling note; and
// removed the unsupported "million-plus women" extrapolation). Her byline and
// review date (2026-12-28) are wired in src/data/reviewers.ts.

const ext = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const S = {
  // Our own data
  // (internal links are relative, in prose)
  // Medicare policy primaries + framing
  medicareTelehealth: "https://www.medicare.gov/coverage/telehealth",
  goodrx:
    "https://www.goodrx.com/insurance/medicare/does-medicare-cover-menopause-treatment",
  baik: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11465799",
  // Provider pages (dated reads in the index)
  maven: "https://www.mavenclinic.com/hormone-care",
  plushcare: "https://plushcare.com/condition/get-menopause-treatment-online",
  elektra: "https://elektrahealth.com/lp/insurance-billing/",
  midi: "https://joinmidi.com/chalenejohnson",
  winona: "https://bywinona.com/online-menopause-specialists",
  wisp: "https://hellowisp.com/learn/faq",
  nurx: "https://www.nurx.com/menopause-hrt",
  sesame: "https://sesamecare.com/service/menopause-treatment",
};

export const HRT_MEDICARE_MENOPAUSE_GAP: ArticleData = {
  slug: "medicare-menopause-telehealth-gap",
  image: "/article-images/medicare-menopause-telehealth-gap.webp",
  imageAlt: "An older woman at a kitchen table using a laptop for a menopause telehealth visit with her insurance card",
  // IMAGE PENDING: scripts/article-image.mjs returned 429 credit_balance_exhausted
  // on 2026-12-28, so no hero image was generated. The card and masthead fall
  // back to heroColor; the Article schema falls back to the default OG image —
  // both valid. Once image credits are restored, run:
  //   node scripts/article-image.mjs --slug medicare-menopause-telehealth-gap \
  //     --data src/lib/seeds/hrt-articles/medicare-menopause-telehealth-gap.ts \
  //     --scene "a calm sunlit home kitchen, a woman in her late sixties of average build at a wooden table with an open laptop and tea, a health insurance card and reading glasses beside her, candid documentary photography, no text, no logos, no before and after" \
  //     --alt "An older woman at a kitchen table using a laptop for a menopause telehealth visit with her insurance card"
  // then regenerate src/lib/image-dims.json and re-screenshot.
  title: "Menopause Telehealth and Medicare: The 18-Provider Gap",
  description:
    "Of 18 direct-to-consumer menopause telehealth providers, zero accept Original Medicare. Yet Medicare does cover HRT and visits through a clinician.",
  category: "Investigation",
  readTime: "11 min read",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  heroColor: "#F6EFF4",
  author: "Treatments Hub Research Team",
  keyTakeaways: [
    "Of the 18 direct-to-consumer menopause telehealth providers we track in our Menopause Access Index, 0 accept Original (traditional) Medicare. Source: our index, provider reads Dec 24-25, 2026.",
    "Just 1 of 18 (Elektra) bills any Medicare at all, and only select plans in about six states (NY, CT, MA, FL, PA, NJ). Two (Maven, PlushCare) take Medicare Advantage but explicitly refuse Original Medicare.",
    "This is a channel gap, not a coverage gap: Original Medicare covers menopause office visits (Part B) and HRT drugs (Part D) through a clinician and pharmacy that accept Medicare. Baik 2024 (Menopause) shows HT use among 65+ women was 5.5% in 2020, dispensed through Part D.",
    "Only 2 of 18 bill any Medicaid, and one of those (Pandia) only for the medicine, not the visit.",
  ],
  sections: [
    {
      heading: "Does Medicare cover menopause telehealth?",
      body: `<div class="qa"><strong>The short answer</strong>Of the 18 direct-to-consumer menopause telehealth providers in our Menopause Access Index, <strong>0 accept Original (traditional) Medicare</strong>. Only one, Elektra, bills any Medicare, and only select plans in about six states. This is a channel gap, not a coverage gap: Original Medicare still covers menopause office visits under Part B and HRT drugs under Part D, as long as you use a clinician and pharmacy that accept Medicare. The convenient cash-pay telehealth lane is what shuts Medicare patients out, not Medicare.</div><p>We read the public pricing and insurance pages of every provider in the <a href="/hrt/menopause-access-index">Menopause Access Index</a> on December 24 and 25, 2026, with no signup and no quiz. The index counts 18 prescribing providers (two more, Teladoc and Amwell, are benefit-gated comparators we never price-rank). Across all 18, not one accepts Original Medicare on a standard national basis. That is the finding, stated plainly, and the rest of this page shows the working and what a woman on Medicare can do about it.</p><p>One number keeps the story honest. Among roughly 10.9 million senior Medicare women, the share taking estrogen-containing hormone therapy was 5.5% in 2020, ${ext(S.baik, "Baik and colleagues reported in Menopause")} (2024, read December 28, 2026). Those prescriptions were dispensed and paid through Medicare Part D. So Medicare does buy HRT for older women. What it will not buy is a visit with a service that refuses to bill it.</p>`,
    },
    {
      heading: "How many menopause telehealth providers accept Medicare?",
      body: `<p>Here is the whole category at a glance, counted from the insurance records in our index. The denominator is the 18 prescribing providers.</p><table><thead><tr><th>Medicare status</th><th>Providers</th><th>Count (of 18)</th></tr></thead><tbody><tr><td>Accept Original (traditional) Medicare</td><td>None</td><td>0</td></tr><tr><td>Bill any Medicare (select plans, ~6 states only)</td><td>Elektra</td><td>1</td></tr><tr><td>Medicare Advantage only, Original Medicare explicitly refused</td><td>Maven, PlushCare</td><td>2</td></tr><tr><td>Say they take no Medicare at all</td><td>Winona, Alloy, Midi, Nurx, Wisp, Sesame</td><td>6</td></tr><tr><td>Cash-pay / no published Medicare policy</td><td>Evernow, Gennev, Hers, Hone, Joi, Pandia, Stella, Interlude, Elevate MD</td><td>9</td></tr></tbody></table><p>Source: <a href="/hrt/menopause-access-index">Menopause Access Index</a> insurance records, provider pages read December 24-25, 2026. The zero in the top row is the headline. The nine in the bottom row are a finding in their own right: half the category does not publish a findable Medicare policy at all, which is itself a transparency problem for the women most likely to ask.</p><p>We do not inflate the bottom group into "confirmed refuses." Most are cash-pay and do not bill any insurance, so a Medicare patient would pay out of pocket, but "no published policy" is what the pages actually show. We also do not upgrade Elektra: it bills select Medicare plans in roughly six states, and its own pages do not say whether that includes Original Medicare fee-for-service, so we count it as "any Medicare," never "accepts Medicare."</p>`,
    },
    {
      heading: "Which providers take Medicare or Medicaid, in their own words?",
      body: `<p>The counts come from what each provider says on its own pages. These are the ones that state a policy, quoted or paraphrased from the reads logged in our index.</p><table><thead><tr><th>Provider</th><th>Original Medicare</th><th>Medicaid</th><th>What the page says</th></tr></thead><tbody><tr><td>Elektra</td><td>Select plans, ~6 states</td><td>Select states</td><td>Medicare "select plans/states (NY, CT, MA, FL, PA, NJ)"; Medicaid select (NY, PA, NJ, plus Aetna Better Health of IL). Cash out-of-network: $249 initial, $149 follow-up.</td></tr><tr><td>Maven</td><td>No (Advantage only)</td><td>No</td><td>"does not accept Medicaid, Medi-Cal, TRICARE, or original Medicare plans," but "does accept Medicare Advantage (Part C) plans."</td></tr><tr><td>PlushCare</td><td>No (some Advantage)</td><td>No</td><td>Original Medicare Part B not accepted since January 1, 2026; some Medicare Advantage accepted; Medicaid not billed.</td></tr><tr><td>Midi Health</td><td>No</td><td>No</td><td>"Midi is not covered by Medicare or any Medicare-related insurance plan." Cannot treat Medicaid or Medi-Cal patients "even as self-pay."</td></tr><tr><td>Winona</td><td>No</td><td>No</td><td>Out-of-network with all insurers including Medicare and Medicaid; does not bill insurance.</td></tr><tr><td>Wisp</td><td>No</td><td>No</td><td>"Wisp is not contracted with Medicaid or Medicare at this time."</td></tr><tr><td>Nurx</td><td>No</td><td>No</td><td>Self-pay only; says it cannot serve patients enrolled in Medicare, Medicaid or TRICARE.</td></tr><tr><td>Sesame</td><td>No</td><td>No</td><td>"we do not bill health insurance in order to keep prices affordable."</td></tr><tr><td>Alloy</td><td>No</td><td>No</td><td>Does not accept insurance; HSA/FSA only.</td></tr><tr><td>Pandia</td><td>No published policy</td><td>Yes, medication only</td><td>Medicaid for the medicine at a partner pharmacy in 7 states (AZ, CA, CO, MD, MI, OH, PA); "does not accept insurance for the telehealth consults."</td></tr></tbody></table><p>Source: <a href="/hrt/menopause-access-index">Menopause Access Index</a>, provider pages read December 24-25, 2026 (${ext(S.maven, "Maven")}, ${ext(S.plushcare, "PlushCare")}, ${ext(S.elektra, "Elektra")}, ${ext(S.midi, "Midi")}, ${ext(S.winona, "Winona")}, ${ext(S.wisp, "Wisp")}, ${ext(S.nurx, "Nurx")}, ${ext(S.sesame, "Sesame")}). Only 2 of 18 bill any Medicaid: Elektra in select states and Pandia for medication only. The remaining providers either say no to Medicaid or publish no policy. Some of these cash-pay services prescribe compounded hormones, which are not FDA-approved; our <a href="/hrt/menopause-access-index/methodology">methodology page</a> records which providers prescribe FDA-approved products only.</p>`,
    },
    {
      heading: "Does Medicare cover menopause hormone therapy at all?",
      body: `<p>Yes, and this is the part the headline must not drown out. Original Medicare is Parts A (hospital) and B (medical); Part D, the prescription drug coverage, is obtained separately to add to Original Medicare. Part B covers medically necessary menopause consultations and eligible telehealth services, including the office visit, when the clinician accepts Medicare. Part D covers hormone therapy medications, ${ext(S.goodrx, "as GoodRx sets out")} (2026, read December 28, 2026). The gap is not that Medicare refuses menopause care. It is that these particular telehealth brands refuse to bill Medicare.</p><p>The strongest proof is in the dispensing data, not a marketing page. When researchers obtained Medicare Parts A, B, C and D records for about 10.9 million senior women, they found the share on estrogen-containing hormone therapy fell by half, from 11.4% in 2007 to 5.5% in 2020, ${ext(S.baik, "Baik and colleagues reported in Menopause")} (published March 9, 2024, read December 28, 2026). Every one of those prescriptions ran through Medicare Part D. Medicare pays for HRT. It does so through a participating clinician and pharmacy, which is exactly the lane these cash-pay services sit outside.</p><p>So when a menopause telehealth homepage is silent on Medicare, read it as "we will not bill your Medicare," not "Medicare will not cover this." A woman can usually get the same estradiol patch or oral progesterone through a Medicare-accepting clinician and a Part D pharmacy. What she loses by being turned away from the DTC service is the speed and the one-page checkout, plus whatever cash she would have spent there.</p>`,
    },
    {
      heading: "Why don't these services take Original Medicare?",
      body: `<p>Two reasons show up in the pages themselves. The first is the business model: most of the 18 run on cash subscriptions and simply do not bill third-party insurance, which keeps their pricing and operations simple. The second is a rule many patients do not know. A clinician who has formally opted out of Medicare may still treat an Original Medicare patient and accept private payment, but only under a compliant written private contract (Medicare's private contracting rules), under which neither the patient nor the clinician bills Medicare for that care. PlushCare's pages note it stopped accepting Original Medicare Part B in January 2026; where a service simply does not bill Medicare rather than using such a private contract, the Part B patient pays out of pocket with no Medicare reimbursement.</p><p>Medicare Advantage is the telling exception. Maven and PlushCare both accept some Medicare Advantage (Part C) plans while refusing Original Medicare. Advantage plans are run by private insurers that have room to offer extra telehealth benefits traditional Medicare does not, which is why a service can be in-network for Part C and out of the picture for fee-for-service Medicare. If you are on Medicare Advantage, it is worth asking a provider directly; if you are on Original Medicare, the Advantage answer does not help you.</p>`,
    },
    {
      heading: "What can women on Medicare actually do?",
      body: `<p>Plenty, and none of it requires a cash-pay telehealth brand. The practical path is to use Original Medicare the way it is built to work for menopause care.</p><ul><li><strong>Use a clinician who accepts Medicare.</strong> Part B covers the menopause visit, including telehealth, when the clinician participates. Through December 31, 2027, Medicare covers telehealth you can get from your home anywhere in the US, ${ext(S.medicareTelehealth, "medicare.gov states")} (read December 28, 2026); after the Part B deductible you pay 20% of the approved amount when the clinician accepts Medicare assignment. That flexibility only helps if the clinician accepts Medicare, so confirm it when you book.</li><li><strong>Fill the HRT through your Part D plan.</strong> Ask whether your specific hormone therapy, by name, form and formulation, is on your Part D plan's formulary, what tier it sits on, and whether it requires prior authorisation. Estradiol patches, oral estradiol and oral micronized progesterone are commonly covered; your copay depends on your plan.</li><li><strong>If you have Medicare Advantage, ask the provider directly.</strong> Maven and PlushCare accept some Advantage plans. Confirm your plan is in-network before your first visit, because Advantage networks vary.</li><li><strong>Watch the compounded-versus-approved line.</strong> Several cash-pay services lean on compounded hormones, which are not FDA-approved and which Part D generally will not cover, although certain compounded ingredients may still qualify for Part D coverage. An FDA-approved product from a Medicare-accepting clinician can be covered through Part D for a Medicare patient. One clinical caution: compounded transdermal progesterone creams may provide inadequate endometrial protection, so a woman with a uterus should not rely on a compounded progesterone cream to oppose systemic estrogen.</li></ul><p>A clinical note, as general information: the decision to use systemic hormone therapy is an individualised risk-benefit assessment, and that weighing matters most when systemic HRT is started after age 60 or more than 10 years after menopause. Treatment does not automatically need to stop at age 65; whether to continue is a judgement made with your clinician, not a function of a birthday. Low-dose vaginal estrogen, used for local symptoms, generally does not require additional progestogen therapy. None of this is medical advice; decisions about starting, continuing or stopping HRT belong with your prescriber.</p><p>For the mechanics of a telehealth menopause visit, our guide to <a href="/hrt/articles/how-to-get-hrt-online">getting HRT online</a> walks through the steps, and <a href="/hrt/articles/online-hrt-cost">online HRT costs</a> breaks down what the cash services charge so you can compare that against your Medicare copay. The <a href="/hrt/menopause-access-index/state-explorer">state explorer</a> shows which tracked providers operate where you live.</p>`,
    },
    {
      heading: "Can I use telehealth from home with Medicare?",
      body: `<p>Yes, for now. Several Medicare telehealth flexibilities lapsed on September 30, 2025, then were extended through December 31, 2027. Within that window, ${ext(S.medicareTelehealth, "medicare.gov")} says Part B covers telehealth services you can get from anywhere in the US, including your home (read December 28, 2026). Two conditions decide whether it helps you. The provider has to accept Medicare, which none of the 18 DTC services do on an Original Medicare basis, and the benefit itself is time-bound: without further legislation it would narrow again after December 2027. If you rely on telehealth, raise both points with a Medicare-accepting clinician rather than assuming a cash service is your only remote option.</p>`,
    },
    {
      heading: "How we counted this",
      body: `<p>Every figure here comes from our <a href="/hrt/menopause-access-index">Menopause Access Index</a>, a dated dataset we maintain, not from any single provider's marketing. We read each provider's public pricing and insurance pages on December 24 and 25, 2026, with no account and no quiz, and we record the exact wording, the source URL and the read date for each claim. The denominator throughout is the 18 prescribing providers; Teladoc and Amwell are tracked as benefit-gated comparators and never counted in a price or acceptance ranking, because neither publishes a menopause cash price.</p><p>The counts add up two ways. By raw policy field: 1 provider lists any Medicare (Elektra), 6 say no, and 11 publish nothing findable. From those 11, we pull out the 2 that accept Medicare Advantage while refusing Original Medicare (Maven, PlushCare), which leaves 9 with no published Medicare policy. Either way the Original Medicare figure is 0 of 18. The full method, source list and change log live on the <a href="/hrt/menopause-access-index/methodology">methodology page</a>.</p>`,
    },
    {
      heading: "What we could not verify",
      body: `<p>Three honest gaps. First, Elektra's pages say "select Medicare plans" without stating whether that includes Original Medicare fee-for-service or only Advantage, so we report "1 of 18 bills any Medicare," never "1 accepts Original Medicare." Second, a few refusals rest partly on secondary readings of terms pages, including Nurx and Sesame, so we frame those as "says it does not bill or cannot serve" rather than an independently reconfirmed absolute. Third, we did not pin a single primary source for the exact number of Medicare-age US women who want menopause care, so we do not quote a population total; the Baik prevalence (5.5% in 2020) describes only the share already dispensed HRT through Part D, not an estimate of unmet demand.</p><p>One provider, Stella, carries an unresolved contradiction between marketing that says it is in-network and terms that say it is cash-pay only, so we hold it as unknown rather than count it either way. None of these gaps changes the headline. Zero of the 18 providers accept Original Medicare.</p>`,
    },
    {
      heading: "The bottom line",
      body: `<p>The direct-to-consumer menopause telehealth boom has largely been built on cash, and that leaves Medicare patients outside the door: 0 of 18 providers accept Original Medicare, 1 bills any Medicare at all, and 2 take only Medicare Advantage. But the door into menopause care is not locked. Original Medicare covers the visit under Part B and the hormones under Part D through a clinician and pharmacy that accept it, which is how millions of older women have filled HRT for years. If you are on Medicare, you are not choosing between these apps and nothing. You are choosing between a cash-pay app and your own coverage, used through a participating clinician. For the wider picture, read <a href="/hrt/articles/hrt-for-menopause-guide">our guide to HRT for menopause</a> and <a href="/hrt/articles/menopause-hormone-therapy-2026-what-changed">what changed for menopause hormone therapy in 2026</a>. In February 2026 the FDA approved the first revised menopause hormone therapy labels, removing the boxed warnings on cardiovascular disease, breast cancer and dementia (the endometrial-cancer boxed warning on systemic estrogen-alone products remains); the current labelling, and how it applies to you, is a conversation to have with your clinician. This is general information about coverage, not medical advice.</p>`,
    },
  ],
};
