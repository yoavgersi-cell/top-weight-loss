import type { Article } from "./articles";
import { ALTRX_SIGNUP_FIGURE } from "./signup-walkthroughs";

// Brand-question clusters (is-X-legit / X-cost / X-alternatives) for every
// weight-loss affiliate provider. House rules for these pieces:
//   - Every fact, price and quote is real - from the provider's published
//     program details or our own config data. Nothing invented, ever.
//   - No shared section skeletons: headings are specific to each provider and
//     each article, never a reusable template.
//   - Dense and useful beats long: concrete numbers, real math, honest
//     trade-offs. Tables only where the data is genuinely tabular.
export const brandClusterArticles: Article[] = [
  // ═════ embody ═════
  {
    slug: "embody-tirzepatide-review",
    title: "embody Tirzepatide Review 2026: $99 Flat, Real User Reports",
    description:
      "embody's compounded tirzepatide: $99/month, flat rate, shipped cold, free expedited delivery. Starting, titrating and switching, from real accounts.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-04",
    updatedAt: "2026-11-22",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "embody's compounded tirzepatide (GLP-1 + GIP) costs $99/month at the current rate, a flat monthly rate that embody says you can pause or adjust at any time. The price includes the medication, the clinician review, supplies and free expedited cold-chain delivery (no timeline guaranteed).",
      "It is the second-cheapest tirzepatide in our ranking after welludr's $65 (promotional price, read Nov 26, 2026), and a flat monthly rate: a year is $1,188 at $99.",
      "Verified Reddit accounts describe same-day approval, a vial within a week, a dose increase at the three-week check-in, and a switcher's order matched to their previous 15 mg dose.",
      "The trade-off is a self-serve model: little live contact, a refill flow one user had to ask Reddit about, and a wait between approval and first shipment in some accounts.",
    ],
    sections: [
      {
        heading: "The price, and what it includes",
        body: `<div class="qa"><strong>The short answer</strong>embody charges <strong>$99/month for compounded tirzepatide</strong>, billed at a flat monthly rate (embody says you can pause or adjust at any time), and <strong>$49/month for compounded semaglutide</strong>. One price covers the medication, the licensed-practitioner review, injection supplies and free shipping - temperature-controlled, tracked and insured, dispatched same day on orders before 2pm CT; embody's Terms do not guarantee a delivery timeline. embody is LegitScript-certified, fills through US-based 503A compounding pharmacies, and issues a partial refund (unused portion less services rendered) if a provider does not approve treatment.</div><p>Two things to understand before comparing it. The medication is compounded tirzepatide, not brand-name Zepbound or Mounjaro; the <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">FDA's guidance on compounded GLP-1 drugs</a> applies. And the price is flat at every dose, which matters more for tirzepatide than for semaglutide because the label titrates from 2.5 mg up to as much as 15 mg weekly, and providers that price per dose charge most at exactly the point you are most committed.</p>`,
      },
      {
        heading: "What starting on embody tirzepatide looks like",
        body: `<p>The most useful evidence we hold is from a verified <a href="https://www.reddit.com/r/compoundedtirzepatide/comments/1utd6g7/has_anyone_tried_em_ie_embody_the_price_is_good/" target="_blank" rel="nofollow noopener">r/compoundedtirzepatide thread</a>, because the posters describe the mechanics rather than a verdict.</p><p><strong>Starting from scratch.</strong> One user who had quit a previous provider after a year of stalling: "I found embody and their new low price for triz and was okay with starting at the 2.5 (or slightly lower because of the b12). The med check was quick and I was approved same day, got my vial in just one week. Now 3 weeks in they bumped my dose to 5 (or 4.2) and shipped it out already. When I do the check in they will decide if I stick with 5 or go to 7.5 following month. But yeah if I wanted to get 10 from the start that may not have been possible. Everything is on autopilot, that's how they keep costs low." Two facts in there to keep: embody starts new patients at the standard <a href="https://medlineplus.gov/druginfo/meds/a622044.html" target="_blank" rel="noopener">2.5 mg titration dose</a> and raises it at check-ins, and the compounded formulation described contains B12.</p><p><strong>Switching from another provider.</strong> "I just switched to Embody from NativeMed... I placed my order on Monday, dr approved it Tuesday, it shipped today (Thursday) and scheduled to arrive tomorrow. And they matched my last dosage." Asked what arrived: "They sent two small vials and 6 needles with alcohol wipes. Everything is ready to go, I just pull 98 units, so almost a full syringe (15mg)." A third user: "$129 for all levels of tri and no contract and I already moved up my dosages with no issues or kick back."</p><p>The less tidy accounts are in the same threads. One customer received three vials at $129 each but waited about two weeks between approval and the medication actually shipping, with transit itself next-day. Another found the pharmacy had premixed an anti-nausea ingredient without asking, and that the 50-unit doses were larger than expected; the second month's bill was correct.</p>`,
      },
      {
        heading: "How $99 compares to every other tirzepatide provider we rank",
        body: `<p>Published compounded tirzepatide rates at our last verification, with the condition on each:</p><table><tr><th>Provider</th><th>Tirzepatide / month</th><th>The condition</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$65 (promotional price, read Nov 26, 2026)</td><td>Monthly Plan as labeled on its page</td></tr><tr><td><strong>embody</strong></td><td><strong>$99</strong></td><td>Flat monthly rate; pause or adjust any time (embody's words); free expedited delivery (no timeline guaranteed)</td></tr><tr><td><a href="/weight-loss/reviews/directmeds">DirectMeds</a></td><td>Not published</td><td>No subscriptions; injections $297/mo, sublingual semaglutide $249/mo</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$149 (reg. $299)</td><td>Flat at every dose; pause or cancel anytime</td></tr><tr><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>Not listed</td><td>Monthly, all-inclusive with video visits and coaching</td></tr><tr><td><a href="/weight-loss/reviews/sprout">Sprout</a></td><td>from $149</td><td>12-month plan, billed upfront; $199 month to month</td></tr><tr><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Not published per drug (plans from $149, read Nov 26, 2026)</td><td>No long-term contract; unlimited check-ins</td></tr><tr><td><a href="/weight-loss/reviews/shed">SHED</a></td><td>$299</td><td>Monthly; results guarantee</td></tr></table><p>A year on embody tirzepatide is <strong>$1,188</strong> at the $99 rate. welludr saves $408 a year at its promotional $65 (read Nov 26, 2026) on a plan its page labels Monthly Plan, though its refund policy (read Nov 22, 2026) still describes 12-month plans as prepaid; everyone else costs more. The full dose-by-dose and brand-name picture is in the <a href="/weight-loss/tirzepatide">tirzepatide provider guide</a>, and embody's semaglutide math is in the <a href="/weight-loss/articles/embody-cost">embody cost guide</a>.</p>`,
      },
      {
        heading: "What embody's Reddit threads say",
        body: `<p>Across the Reddit threads we verified, the pattern is consistent: the medication arrives fast once it ships and the price is what it says, but embody is built to run with little human contact. "Great if you don't need to actually talk to anyone," as the r/compoundedtirzepatide poster put it. Our <a href="/weight-loss/articles/is-embody-legit">legitimacy audit</a> goes through the full record.</p>`,
      },
      {
        heading: "Where embody tirzepatide falls short",
        body: `<p><strong>You start at the bottom of the ladder.</strong> New patients begin at the standard 2.5 mg dose and move up at check-ins; if you are not switching with a documented dose, you cannot start high. <strong>Support is messaging-first.</strong> One Reddit user could not find a refill option in the dashboard and had to ask the community; another called the replies AI-generated. <strong>Pipeline time varies.</strong> The switcher above went order-to-delivery in four days; another customer waited about two weeks between approval and shipment. Order before your current supply runs low. <strong>No coaching, no dietician, no brand-name shelf.</strong> If you want a human program around the medication, <a href="/weight-loss/articles/medvi-tirzepatide-cost">Medvi's all-inclusive plans</a> (from $99; no tirzepatide price listed in our index) are the comparison to make.</p>`,
      },
      {
        heading: "Is embody tirzepatide worth it?",
        body: `<p><strong>Worth it</strong> if you want a flat monthly rate on compounded tirzepatide, fast cold-chain delivery, and you are comfortable with a self-serve program that titrates you on the standard schedule. For switchers with a documented dose it is one of the smoother moves we have verified.</p><p><strong>Look elsewhere</strong> if you want live clinician contact built in, if you need to start above 2.5 mg without documentation, or if $65 (promotional price, read Nov 26, 2026) at welludr beats $99 a month for you.</p><p class="cta-row"><a href="/weight-loss/reviews/embody">→ Read the full embody review, with both plans and real customer reviews</a></p><p class="cta-row"><a href="/weight-loss/embody-vs-wellmedr">→ embody vs welludr: $99 flat monthly rate vs $65 (promotional price, read Nov 26, 2026)</a></p><p>Compounded tirzepatide is not an FDA-approved product. Prices are embody's published rates at our last verification and can change; confirm on embody's site. This article is general information, not medical advice.</p>`,
      },
    ],
  },
  // ═════ Ro ═════
  {
    slug: "is-ro-legit",
    title: "Is Ro Legit for Weight Loss? Yes, With Billing Caveats",
    description:
      "Yes. Ro is an established US telehealth company with licensed providers and its own pharmacy. Its two-part bill, membership plus medication, is the catch.",
    category: "Guide",
    readTime: "8 min read",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Yes, Ro is legitimate: an established US telehealth company, licensed providers who review your intake, and medication filled by Ro's own pharmacy.",
      "Ro sells brand-name medication - the Wegovy pill and pen, Zepbound - billed separately from a Body membership ($39 the first month, then $74-$149/month). Insurance can cover the medication.",
      "On Reddit the results are real (22 to 60 pounds in the threads we verified) and the recurring friction is cost: one highly upvoted member left over price after a good experience.",
    ],
    sections: [
      {
        heading: "The short answer, and what \"legit\" covers",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Ro is one of the longest-established telehealth companies in the US, its weight-loss program runs through licensed providers who review a medical intake and can decline you, and medication ships from Ro's own in-house pharmacy. What \"legit\" does not settle is whether its pricing model suits you: Ro bills a membership and the medication separately, and that bill is the thing to understand before you sign up.</div><p>This audit uses the same three tests we apply to every provider in our <a href="/weight-loss/how-to-choose-a-glp1-provider">GLP-1 provider guide</a>: is there a real clinical gate, do the published prices survive contact with the checkout, and what do patients report when you read the critical posts first.</p>`,
      },
      {
        heading: "How Ro's weight-loss process actually works",
        body: `<p>You complete an online medical assessment. A qualified provider reviews it and decides whether treatment is appropriate. If prescribed, medication is dispensed by Ro's integrated pharmacy and delivered to your home, with dose adjustments handled by the provider over time.</p><p>Two things make Ro structurally different from the compounded-first providers in our ranking. First, Ro's published weight-loss pricing centers on <strong>brand-name medication</strong> - the <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">Wegovy</a> pill and pen and the Zepbound KwikPen - rather than a flat compounded plan. Second, <strong>insurance can apply</strong> to the medication. If your plan covers a GLP-1, Ro's route can cost far less than any cash price on this site; if it does not, you pay Ro's cash rates plus the membership.</p>`,
      },
      {
        heading: "What Ro patients report on Reddit",
        body: `<p>The Reddit threads we verified are unusually rich in numbers. \"I used Ro for 3 months and dropped 25 lbs... they were seamless throughout the whole process\" - and then: \"The pricing ended up being the deciding factor for me after those few months, I started with another provider.\" A member since January 2024: \"I'm loyal because they delivered what was promised... I've lost 50-60 lbs. I get my Wegovy shots through insurance and Walgreens.\" Another: \"I've been on Ro for 3 months and have lost 22 pounds! Extremely happy!\"</p><p>The counterweights: a Zepbound user two months in on the 2.5 mg starter vials \"lost 1 pound. Just one... It's been expensive and frustrating,\" and a prospective customer asking \"Could someone explain the cost breakdown to me? It's somewhat confusing.\" Results and service draw little criticism; the membership-plus-medication cost is the thing people leave over. Single posts are anecdotes; we quote them because the same theme repeats.</p>`,
      },
      {
        heading: "Where the skepticism is fair",
        body: `<p>Two places. <strong>The bill is two bills.</strong> A membership ($39 the first month, then $74 to $149 a month depending on plan) plus the medication at Ro's cash rate unless insurance covers it - the Wegovy pill from $149 the first month and then $299, the Zepbound KwikPen from $299 the first month and then more. Our <a href="/weight-loss/articles/ro-cost">Ro cost guide</a> does the full math. <strong>It is not the cheap route.</strong> Paying cash, compounded semaglutide at <a href="/weight-loss/reviews/wellmedr">welludr</a> ($35, promotional price, read Nov 26, 2026), <a href="/weight-loss/reviews/embody">embody</a> ($49) or <a href="/weight-loss/reviews/altrx">altRx</a> ($89) costs a fraction of brand-name medication plus a membership. Ro's case is strongest when insurance pays for the drug.</p>`,
      },
      {
        heading: "So - is Ro legit?",
        body: `<p>Yes. Licensed providers who can decline you, an in-house pharmacy, and brand-name FDA-approved medication. Decide on the model, not the legitimacy. If your insurance covers a GLP-1 and you want the branded pen through a reputable platform, Ro is a strong fit. If you are paying cash and want the lowest monthly number, the compounded providers win on price by a wide margin.</p><p class="cta-row"><a href="/weight-loss/reviews/ro">→ Read the full Ro review, with plans and pricing</a></p><p class="cta-row"><a href="/weight-loss/medvi-vs-ro">→ Medvi vs Ro: all-inclusive compounded care vs brand-name plus membership</a></p><p class="cta-row"><a href="/weight-loss/embody-vs-ro">→ embody vs Ro: $49 flat vs the membership model</a></p><p>Prices are Ro's published rates at our last verification and change; confirm on Ro's site. This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "ro-cost",
    image: "/article-images/ro-cost.webp",
    imageAlt:
      "A navy desk calculator, a stack of coins and a plain card on a clean surface, working out telehealth cost",
    title: "ro Weight Loss Cost 2026: The Membership Math Nobody Shows",
    description:
      "ro charges a $39 first-month membership, then $74-$149, plus the medication on top: Wegovy pill from $149, Zepbound from $299. Your real year-one total.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Ro's weight-loss cost is two charges: the Body membership ($39 for the first month, then $74 to $149 a month; $74 is the 12-month prepaid rate) and the medication, billed separately.",
      "Published cash medication rates: Wegovy pill $149 the first month then $299; Wegovy pen from $199 at intro rates then $299-$399; Zepbound KwikPen from $299 the first month then $399-$449.",
      "Paying cash for the Wegovy pill, a first year runs roughly $4,300 including membership. If insurance covers the medication, you pay the membership plus your copays, which can make Ro the cheapest route on this site.",
      "Compounded semaglutide at welludr ($35, promotional price, read Nov 26, 2026), embody ($49) or altRx ($89) is all-inclusive and far cheaper for cash payers; Ro's value is brand-name medication and the insurance route.",
    ],
    sections: [
      {
        heading: "The two charges, and what each one is",
        body: `<div class="qa"><strong>The short answer</strong>Ro bills a <strong>Body membership</strong> - $39 for the first month, then $74 to $149 a month depending on the plan, with $74 the rate on a 12-month prepaid plan - and, separately, the <strong>medication</strong>, either through your insurance or at Ro's cash price. The $39 pays for the consultation and membership, not the medicine. That single fact is behind most of Ro's low-star reviews, so read it twice before paying.</div><p>The membership covers the provider assessment and follow-up, ongoing dose adjustments and the pharmacy service. The medication is brand-name: Ro's published weight-loss pricing centers on the Wegovy pill and pen and the Zepbound KwikPen rather than a flat compounded plan (our <a href="/weight-loss/articles/glp1-weight-loss-medications-guide">GLP-1 weight loss medications compared</a> guide lines up those brand-name options). Ro says some plans may be HSA/FSA eligible; confirm for your plan.</p>`,
      },
      {
        heading: "Ro's published medication prices",
        body: `<p>Cash rates at our last verification. Every one has an introductory price and a higher ongoing price, which is the number to budget against:</p><table><tr><th>Medication</th><th>First month</th><th>Ongoing</th></tr><tr><td>Wegovy pill (semaglutide)</td><td>$149</td><td>$299/month</td></tr><tr><td>Wegovy pen (semaglutide)</td><td>from $199</td><td>$299-$399/month</td></tr><tr><td>Zepbound KwikPen (tirzepatide)</td><td>from $299</td><td>$399-$449/month</td></tr></table><p>Where insurance covers a GLP-1, the medication line becomes your copay instead - one Reddit member we verified gets \"Wegovy shots through insurance and Walgreens\" and has stayed with Ro since January 2024. Where it does not, these are the cash figures, on top of the membership.</p>`,
      },
      {
        heading: "What a year on Ro costs",
        body: `<p>Three realistic scenarios at the published rates, membership included. Monthly membership is taken as $39 for month one and $149 thereafter on the monthly plan; the prepaid plan is $74 a month for twelve months.</p><table><tr><th>Scenario</th><th>Membership, year one</th><th>Medication, year one</th><th>Total</th></tr><tr><td>Wegovy pill, cash, monthly membership</td><td>$39 + 11 × $149 = $1,678</td><td>$149 + 11 × $299 = $3,438</td><td>about $5,100</td></tr><tr><td>Wegovy pill, cash, 12-month prepaid membership</td><td>12 × $74 = $888</td><td>$3,438</td><td>about $4,300</td></tr><tr><td>Insurance covers the medication, prepaid membership</td><td>$888</td><td>Your copays</td><td>$888 + copays</td></tr></table><p>Two things change the math. If insurance pays, Ro is often the cheapest way on this site to be on brand-name medication under medical supervision. If you are paying cash, the medication line dominates everything: the membership is a fifth of the bill. To total a compounded alternative over the same year, the <a href="/weight-loss/glp1-cost-calculator">GLP-1 cost calculator</a> multiplies every verified provider price by your months and names the cheapest verified provider.</p>`,
      },
      {
        heading: "How Ro's cost compares to other providers",
        body: `<p>The honest comparison is route versus route, not number versus number. Compounded providers sell one all-inclusive price for compounded medication; Ro sells brand-name medication plus a membership; the head-to-head with a flat-price compounded plan is in <a href="/weight-loss/articles/embody-vs-ro-weight-loss">embody vs ro for weight loss</a>.</p><table><tr><th>Route</th><th>Semaglutide, monthly</th><th>What is included</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a>, compounded</td><td>$35 (promotional price, read Nov 26, 2026)</td><td>Medication, provider, coach, shipping</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a>, compounded</td><td>$49, flat monthly rate</td><td>Medication, provider, shipping</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a>, compounded</td><td>$89 flat at every dose</td><td>Medication, provider, shipping</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a>, brand-name Wegovy</td><td>$1,579 cash, flat</td><td>Medication, provider, shipping; no membership</td></tr><tr><td><strong>Ro</strong>, brand-name Wegovy pill</td><td><strong>$299 ongoing + $74-$149 membership</strong></td><td>Provider, in-house pharmacy, dose adjustments</td></tr><tr><td><strong>Ro</strong>, brand-name via insurance</td><td><strong>copay + $74-$149 membership</strong></td><td>As above</td></tr></table><p>Read it this way: for cash payers who are open to compounded medication, Ro is three to six times the monthly cost of the value tier, which is exactly the friction the Reddit threads describe. For anyone who wants the FDA-approved branded product, Ro's cash pen prices sit below altRx's flat $1,579 once you add the membership, and the insurance route can beat everything. The <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name guide</a> covers the trade-off itself.</p>`,
      },
      {
        heading: "Is Ro worth the cost?",
        body: `<p><strong>Worth it</strong> if your insurance covers a GLP-1, or if you specifically want brand-name Wegovy or Zepbound dispensed by an established company with its own pharmacy and provider follow-up. The membership is the price of that structure.</p><p><strong>Not worth it</strong> if you are paying cash and the monthly number is what matters: the same semaglutide molecule, compounded, costs $49 to $89 all-in elsewhere, and over a year the gap is thousands of dollars. Ro's own reviewers say as much - \"the pricing ended up being the deciding factor\" after a good three months.</p><p>Before you pay the $39: know that it is the consultation fee, check whether your insurance covers the medication, and ask what the ongoing (not introductory) medication price will be at your maintenance dose.</p><p class="cta-row"><a href="/weight-loss/reviews/ro">→ Read the full Ro review</a></p><p class="cta-row"><a href="/weight-loss/articles/is-ro-legit">→ Is Ro legit? What customer reviews and Reddit say</a></p><p class="cta-row"><a href="/weight-loss/altrx-vs-ro">→ altRx vs Ro: flat cash prices vs membership plus insurance</a></p><p>Prices are Ro's published rates at our last verification and change; confirm on Ro's site. Brand-name Wegovy and Zepbound are FDA-approved; this article is general information, not medical advice.</p>`,
      },
    ],
  },
  // ═════ Medvi ═════
  {
    slug: "is-medvi-legit",
    title: "Is Medvi Legit? Video Visits, $99 Pricing, Verdict (2026)",
    description:
      "Yes. Licensed providers on real video visits, all-inclusive pricing from $99 a month, and the fair criticisms. What we checked, and how to check Medvi yourself.",
    category: "Guide",
    readTime: "9 min read",
    publishedAt: "2026-08-06",
    updatedAt: "2026-11-22",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Yes, Medvi is legitimate: licensed providers on real video visits and a medical intake that can end in a decline.",
      "Pricing is all-inclusive and HSA/FSA-approved, with plans from $99 a month (Medvi site, read Nov 3, 2026); its page does not list a separate tirzepatide price.",
      "Fair criticisms: it is not the cheapest (welludr $35, a promotional price read Nov 26, 2026, and embody $49), it is compounded-only, it is monthly-only, and whether the support premium is worth it is a personal call.",
    ],
    sections: [
      {
        heading: "The short answer",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Medvi uses licensed providers on real video visits and runs a medical intake that can end in a decline. Pricing is all-inclusive and HSA/FSA-approved, with plans from $99 a month (price index, verified Nov 18, 2026; no per-drug price listed). The fair criticisms: it is not the cheapest, and it is compounded-only and monthly-only.</div><p>Most "is it legit" questions have to be answered from checkable signals: whether a real clinician sits between the checkout and the prescription, whether the published prices survive contact with the checkout page, and whether the company says plainly what it sells. Medvi's answers to each are below.</p>`,
      },
      {
        heading: "What happens after you sign up with Medvi?",
        body: `<p>Medvi's process runs the way regulators expect legitimate telehealth to run. You complete a medical intake covering your history, current medications and goals. A licensed provider reviews it - this is a real gate, not a formality; providers can and do decline patients for whom GLP-1 treatment isn't appropriate. If prescribed, medication ships free to your door, and treatment continues under regular monitoring: scheduled check-ins, dose adjustments handled by the provider, and the ability to reach your care team between visits.</p><p>Two details worth noticing. First, the video-visit model means you actually see and talk to your provider - a higher-touch standard than the questionnaire-only intake some competitors run. Second, plans include a <strong>dietician and care coaching</strong>, which is rare at this price tier and matters clinically: GLP-1s change what and how much you eat, and most people benefit from real guidance through that change.</p>`,
      },
      {
        heading: "Is Medvi's pricing transparent?",
        body: `<p>The most common legitimacy failure in this market isn't fake medicine - it's pricing games: teaser rates that balloon at higher doses, membership fees stacked on top of medication, charges that appear at checkout. Medvi's structure is clean:</p><table><tr><th>Plan</th><th>Medication</th><th>What you pay</th></tr><tr><td>GLP-1</td><td><a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">Compounded semaglutide, weekly</a></td><td>Plans from $99/month, all-inclusive (price index, verified Nov 18, 2026)</td></tr><tr><td>GLP-1 + GIP</td><td>Compounded tirzepatide, weekly</td><td>Not currently listed in our verified index</td></tr></table><p>"All-inclusive" here means the medication, the provider consultations, the monitoring, the dietician and coaching, and free shipping - one number, no surprise charges. It's also <strong>HSA/FSA approved</strong>, so pre-tax dollars work. Full plan details are in our <a href="/weight-loss/reviews/medvi">Medvi review</a>.</p>`,
      },
      {
        heading: "Where the skepticism is fair",
        body: `<p>An honest audit has to include the other side of the ledger. Medvi is not the absolute cheapest way to get semaglutide - even at its listed from-$99 price, <a href="/weight-loss/reviews/wellmedr">welludr</a> sells the same active ingredient for $35 (promotional price, read Nov 26, 2026) and <a href="/weight-loss/reviews/embody">embody</a> for $49. But at a from-$99 price the support-layer premium over welludr ($35) and embody ($49) is $50-$64 a month, before any regular price (none is listed in our index), and whether that is worth it is a personal call, not an objective one. Medvi also prescribes compounded medication only - if you specifically want brand-name Ozempic or Zepbound, you need a provider with a brand shelf like <a href="/weight-loss/reviews/altrx">altRx</a>. And its medication menu is narrower than platforms that also prescribe non-GLP-1 options. For a direct comparison with a no-contract rival, see <a href="/weight-loss/medvi-vs-trimrx">Medvi vs TrimRx</a>.</p>`,
      },
      {
        heading: "So - is Medvi legit?",
        body: `<p>Yes: licensed providers running real video visits, regular monitoring, transparent all-inclusive pricing and HSA/FSA approval. Legitimate does not mean flawless: the monthly-only subscription is a genuine limitation for anyone who wants to buy as needed. The open question isn't legitimacy; it's whether you want to pay mid-market prices for high-touch support on a monthly plan. If you do, Medvi is arguably the strongest version of that offer.</p><p class="cta-row"><a href="/weight-loss/reviews/medvi">→ Read the full Medvi review, with pricing and plan details</a></p><p class="cta-row"><a href="/weight-loss/healthrx-vs-medvi">→ New: how Medvi stacks up against HealthRx's $139 month-to-month price</a></p>`,
      },
      {
        heading: "How we verified this, and how you can",
        body: `<p><strong>What we checked.</strong> The prescribing process, video visits, dietician and coaching come from Medvi's published care model. Prices come from our verified registry, checked against Medvi's site, and are the published cash-pay rates at that date.</p><p><strong>What we could not verify.</strong> The pharmacy that fills Medvi's compounded prescriptions is not named in the material we reviewed. We have no way to audit medical quality. We may earn a commission if you sign up through a link on this page; it does not change what we report.</p><p><strong>Five minutes to check Medvi yourself.</strong></p><ol><li>Before paying, ask support which pharmacy fills the prescription, whether it is a <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">503A pharmacy or 503B outsourcing facility</a>, and whether it compounds the base form of semaglutide rather than a <a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/medications-containing-semaglutide-marketed-type-2-diabetes-or-weight-loss" target="_blank" rel="noopener">salt form</a>. A legitimate provider answers in a sentence.</li><li>On the video visit, ask the provider's name and the state they are licensed in, then look them up on that state's medical or nursing board website. It takes a minute and settles the "real clinician" question for good.</li><li>Read the renewal and cancellation terms before you prepay anything, and confirm the cancellation route in writing.</li><li>Ask what you pay at your maintenance dose. Medvi says the price is all-inclusive with no dose-based increases; get that in writing from support before your first charge.</li></ol><p>This article is general information, not medical advice. Compounded medications are not FDA-approved products; talk to a licensed clinician about whether GLP-1 treatment is appropriate for you.</p>`,
      },
    ],
  },
  {
    slug: "medvi-cost",
    title: "Medvi Cost 2026: What $99/Month Actually Buys You",
    description:
      "Medvi's plans start at $99 a month in our verified index, all-inclusive with a dietician and coaching. The year math from that floor and when a rival wins.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-08",
    updatedAt: "2026-11-22",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Medvi's listing says plans \"start for just $99\" a month (price index, verified Nov 18, 2026; Medvi's site last read Nov 3, 2026). Our index lists no separate semaglutide or tirzepatide price and no regular price.",
      "That one price covers the medication, provider consultations, monitoring, a dietician with care coaching, and free shipping; HSA/FSA accepted, no dose-based increases.",
      "A year at $99 a month is $1,188 ($99 x 12). That is a floor for a plan not tied to one drug, not a quoted total.",
      "The same semaglutide runs $35-$139 at welludr (promotional price, read Nov 26, 2026), embody and HealthRx; Medvi's premium buys the human support layer, worth it only if support determines your success.",
    ],
    sections: [
      {
        heading: "The two numbers, and what “all-inclusive” covers",
        body: `<div class="qa"><strong>The short answer</strong>Medvi's plans <strong>start at $99 a month</strong> in our verified index (verified Nov 18, 2026), with no separate per-drug or regular price listed. That starting price covers the medication, provider consultations, regular monitoring, a dietician with care coaching, and free shipping - no membership fee, no dose-based increases, no checkout surprises. HSA/FSA funds are accepted.</div><p>The bundling is the point. At providers that price à la carte, the advertised medication price is the beginning of the bill, not the end of it. Medvi's price is the end of it - which makes it one of the easiest bills in this market to actually budget for.</p>`,
      },
      {
        heading: "A year on Medvi: the honest math",
        body: `<p>Nobody should start a GLP-1 for one month - clinically meaningful results build over months, with <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">dose titration along the way</a> (see <a href="/weight-loss/articles/first-month-weight-loss-medication">what the first month really looks like</a>). So price it like what it is, a recurring commitment:</p><table><tr><th>Timeline</th><th>At $99/mo (starting price)</th></tr><tr><td>3 months</td><td>$297</td></tr><tr><td>6 months</td><td>$594</td></tr><tr><td>12 months</td><td>$1,188</td></tr></table><p>Two things make that math kinder than it looks. Dose increases are already priced in - many rivals charge more as you titrate up, Medvi doesn't. And HSA/FSA eligibility means those figures can effectively shrink by your marginal tax rate if you pay with pre-tax dollars. The tirzepatide question has its own page in our <a href="/weight-loss/articles/medvi-tirzepatide-cost">Medvi tirzepatide cost guide</a>.</p>`,
      },
      {
        heading: "How does Medvi's $99 compare to other providers?",
        body: `<p>Against the rest of our ranking, at each provider's real listed prices:</p><table><tr><th>Provider</th><th>Semaglutide</th><th>Tirzepatide</th><th>Pricing model</th></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>$65/mo (promotional price, read Nov 26, 2026)</td><td>Promotional price, no end date stated</td></tr><tr><td>embody</td><td>$49/mo</td><td>$99/mo</td><td>Flat monthly rate; pause or adjust any time (embody's words)</td></tr><tr><td>altRx</td><td>$89/mo</td><td>$149/mo</td><td>Flat at every dose, BNPL</td></tr><tr><td>HealthRx</td><td>$139/mo</td><td>$244/mo</td><td>Month to month; $39 first month, then $125 / $199, on a 3-month agreement (read Dec 6, 2026)</td></tr><tr><td>DirectMeds</td><td>$249/mo (sublingual)</td><td>Not published</td><td>Needle-free option; injections $297</td></tr><tr><td><strong>Medvi</strong></td><td><strong>From $99/mo</strong></td><td><strong>Not listed</strong></td><td>Monthly all-inclusive + coaching</td></tr><tr><td>SHED</td><td>$199/mo</td><td>$299/mo</td><td>Coaching + money-back guarantee</td></tr></table><p>Medvi's starting price sits above the cheapest tier here and below SHED, while keeping the bundle. The fair question is what the premium buys. The answer is the human layer: video visits, a dietician and care coaching. Nobody in the cheaper tier bundles that.</p>`,
      },
      {
        heading: "Is Medvi worth it?",
        body: `<p><strong>Worth it:</strong> if support determines whether you succeed. If you've tried medication-only approaches and stalled, if you want a provider who takes the call rather than an inbox, if a dietician guiding your food changes sounds like the missing piece - that's Medvi's actual product, and its review record says it delivers.</p><p><strong>Not worth it:</strong> if you're self-directed and price-sensitive. The same semaglutide runs $35-$139 at <a href="/weight-loss/reviews/wellmedr">welludr</a> (promotional price, read Nov 26, 2026), <a href="/weight-loss/reviews/embody">embody</a> and <a href="/weight-loss/reviews/healthrx">HealthRx</a>; over a year the gap is four figures. The medication doesn't know what you paid for it - the difference is entirely in the care around it.</p><p class="cta-row"><a href="/weight-loss/healthrx-vs-medvi">→ The closest call: HealthRx's $139 month-to-month price vs Medvi's from-$99 plans, compared</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current pricing on each provider's site.</p>`,
      },
    ],
  },
  {
    slug: "medvi-tirzepatide-cost",
    title: "Medvi Tirzepatide Cost (2026): What Our Index Lists",
    description:
      "Medvi lists plans from $99 a month and no separate tirzepatide price in our verified index. What that means, and the tirzepatide prices we can verify.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-09-27",
    updatedAt: "2026-11-22",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Medvi's listing says plans \"start for just $99\" a month (price index, verified Nov 18, 2026; Medvi's site was last read Nov 3, 2026). Our verified index lists no separate tirzepatide price and no regular price for Medvi.",
      "We earlier listed $166 a month for Medvi tirzepatide. That figure was dropped from the index on Nov 3, 2026 because Medvi's page did not show it, so this page no longer prints it or any year total built on it.",
      "Tirzepatide prices we can verify in the index run from $65 to from $299 a month across the providers that publish one. TrimRx also publishes no per-drug tirzepatide price we could read on Nov 26, 2026.",
      "Medvi's page says visits, a dietician and care coaching are included. Compounded tirzepatide is not FDA-approved.",
    ],
    sections: [
      {
        heading: "What does Medvi tirzepatide cost?",
        body: `<div class="qa"><strong>The short answer</strong>Our verified price index does not list a tirzepatide price for Medvi. It lists only that Medvi's plans "start for just $99" a month, with dietician visits and care coaching included and no membership or hidden fees (price index, verified Nov 18, 2026). Medvi's site could not be re-read on Nov 22, 2026, so confirm the tirzepatide price you are quoted before you pay.</div><p>Until Nov 3, 2026 we listed $166 a month for Medvi tirzepatide. Medvi's page stopped showing that figure, so we removed it, along with the regular prices we had listed. See the dated entry in our <a href="/weight-loss/glp1-price-changes">price change log</a>. The semaglutide side of the same listing is covered in our <a href="/weight-loss/articles/medvi-cost">Medvi cost guide</a>.</p>`,
      },
      {
        heading: "How does Medvi compare with other tirzepatide providers?",
        body: `<p>Each provider's tirzepatide price from our price index (welludr, embody, altRx, Collective, Eden and HealthRx read Dec 6, 2026; the other rows were last checked on or before Nov 26, 2026), with the condition attached to it:</p><table><tr><th>Provider</th><th>Tirzepatide / month</th><th>The condition</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$65</td><td>Shown under welludr's "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" banner on Dec 6, 2026 (under its "Black Friday sale discount applied" banner on Dec 4, 2026); no end date shown</td></tr><tr><td>Collective</td><td>$69</td><td>Same price at every dose, plus a $199/year membership</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$99</td><td>Flat monthly rate (read Dec 6, 2026)</td></tr><tr><td>Eden</td><td>$129</td><td>Flat every month, same price at every dose</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>from $149</td><td>Starting price; no promotion shown on Dec 6, 2026</td></tr><tr><td><a href="/weight-loss/reviews/sprout">Sprout</a></td><td>from $149</td><td>12-month plan; $199 month to month</td></tr><tr><td>bmiMD</td><td>$159</td><td>3-month plan, limited-time price</td></tr><tr><td><a href="/weight-loss/reviews/healthrx">HealthRx</a></td><td>$244</td><td>Month to month; $199 after a $39 first month on a 3-month agreement (read Dec 6, 2026)</td></tr><tr><td><a href="/weight-loss/reviews/shed">SHED</a></td><td>from $299</td><td>Starting price</td></tr><tr><td><strong>Medvi</strong></td><td><strong>Not currently listed</strong></td><td>Plans from $99, all-inclusive</td></tr><tr><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Not published per drug</td><td>Plans from $149 (TrimRx site, read Nov 26, 2026)</td></tr></table><p>Medvi cannot be ranked on tirzepatide until it publishes a price we can read. What its page does say is what the price bundles: video visits with a provider, a dietician, care coaching and shipping. The tirzepatide route in full is in our <a href="/weight-loss/tirzepatide">tirzepatide provider guide</a>.</p>`,
      },
      {
        heading: "Is Medvi tirzepatide worth it?",
        body: `<p>We cannot answer that on price, because the tirzepatide price is not currently listed in our verified index. On what Medvi says it includes, it suits people who want a clinician they see, dose changes handled inside scheduled monitoring and a dietician. It suits people who are self-directed and price-sensitive less well, because lighter-touch providers list lower tirzepatide prices.</p><p>On Reddit, a commenter in a verified thread called Medvi "the best triz provider i ever had (changed 3 providers so far)", and the year-long write-ups name the ongoing monthly cost as the one caveat. Our <a href="/weight-loss/articles/is-medvi-legit">legitimacy audit</a> goes through the full record.</p><p class="cta-row"><a href="/weight-loss/reviews/medvi">→ Read the full Medvi review</a></p><p class="cta-row"><a href="/weight-loss/medvi-vs-trimrx">→ TrimRx vs Medvi: prices, plans and terms compared</a></p><p>Compounded tirzepatide is not an FDA-approved product; see the <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">FDA's guidance on compounded GLP-1 drugs</a>. This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "medvi-alternatives",
    title: "Medvi Alternatives 2026: 6 Real Options, Priced & Compared",
    description:
      "Six alternatives to Medvi's all-inclusive GLP-1 program (from $99 a month) - from welludr at $35 to HealthRx at $139 month to month - and each trade-off.",
    category: "Comparison",
    readTime: "7 min read",
    publishedAt: "2026-08-10",
    updatedAt: "2026-11-22",
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Medvi's from-$99 price (index, verified Nov 18, 2026) bundles video visits, a dietician and coaching - every alternative trades away some of that support layer.",
      "Price shoppers: welludr ($35/$65 (promotional prices, read Nov 26, 2026) for the best rate), embody ($49/$99, flat monthly rate) and HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement, overnight shipping).",
      "Shelf and format shoppers: altRx adds the cheapest brand-name shelf (Ozempic $1,149, Zepbound $1,249, Wegovy $1,579) with BNPL; DirectMeds offers needle-free sublingual semaglutide at $249.",
      "The only support upgrade is SHED ($199/$299): formal coaching plus a lose-5%-in-120-days-or-your-money-back guarantee.",
    ],
    sections: [
      {
        heading: "Know what you'd be giving up first",
        body: `<div class="qa"><strong>The short answer</strong>Medvi's from-$99 price (price index, verified Nov 18, 2026) bundles video visits, a dietician and coaching, so every alternative trades away some of that support. Price shoppers have welludr at $35 and $65 (promotional prices, read Nov 26, 2026), embody at $49 and $99 at a flat monthly rate, and HealthRx at $139 month to month (or $125 after a $39 first month on a 3-month agreement). Shelf and format shoppers have altRx, with the cheapest brand-name shelf and BNPL, and DirectMeds with needle-free sublingual semaglutide at $249. The only support upgrade is SHED at $199 and $299 with a money-back guarantee.</div><p>Medvi's pitch is specific: one all-inclusive price - currently from $99/month - buys video visits with providers, plus a dietician and care coaching bundled in. Few alternatives are meaningfully cheaper once the bundle is counted, and every one of them trades away some slice of that support layer. Naming the trade before you switch keeps you from discovering it after.</p><p>The honest map of who leaves Medvi and why: people who realized they're self-directed (price shoppers), people who want brand-name medication (shelf shoppers), and people who want faster fulfillment or a needle-free format (logistics shoppers). Each has a different best alternative.</p>`,
      },
      {
        heading: "For price shoppers: welludr, embody and HealthRx",
        body: `<p><a href="/weight-loss/reviews/wellmedr">welludr</a> is the floor of the reliable market: <strong>$35/month semaglutide, $65 (promotional prices, read Nov 26, 2026) tirzepatide</strong>, same price at every dose, with a coach still included and a weight-loss warranty behind it (plans and billing are in <a href="/weight-loss/articles/wellmedr-cost">welludr cost</a>). <a href="/weight-loss/reviews/embody">embody</a> costs $14 more on semaglutide ($49/$99) and buys a flat monthly price (embody says you can pause or adjust at any time), free expedited delivery (no timeline guaranteed), and a partial refund (unused portion less services rendered) if a provider doesn't approve you.</p><p>The new entry is <a href="/weight-loss/reviews/healthrx">HealthRx</a>: <strong>$139/month semaglutide month to month, or $39 for the first month and then $125/month on a 3-month agreement</strong> (read Dec 6, 2026), LegitScript-certified, with free overnight cold-chain shipping. It's the delivery play - a higher monthly rate than Medvi's from-$99 price, but faster delivery, with a newer brand. We compared them head-to-head in <a href="/weight-loss/healthrx-vs-medvi">HealthRx vs Medvi</a>.</p>`,
      },
      {
        heading: "For shelf and format shoppers: altRx and DirectMeds",
        body: `<p><a href="/weight-loss/reviews/altrx">altRx</a> is the pick if you might want brand-name medication: alongside $89/$149 compounded plans (flat at every dose), it stocks Ozempic at $1,149, Zepbound at $1,249 and Wegovy at $1,579 - the cheapest brand shelf in our ranking - with Buy Now, Pay Later to spread costs. <a href="/weight-loss/reviews/directmeds">DirectMeds</a> owns two niches: <strong>$249/month for sublingual semaglutide</strong> ($297/month for injections; no tirzepatide price is published), the only needle-free sublingual drops option in this comparison, shipped free in 1-2 days with no subscription.</p>`,
      },
      {
        heading: "For support shoppers: SHED is the only upgrade",
        body: `<p>If you're leaving Medvi because you want <em>more</em> structure rather than less, only one direction exists: <a href="/weight-loss/reviews/shed">SHED</a> at $199/$299 (30% off month one, SHED's site, read Nov 26, 2026) bundles formal health coaching with every plan, takes HSA/FSA, and backs the program with the firmest promise in the market - <strong>lose 5% of your body weight in 120 days or your money back</strong>. It's the accountability play: a provider with financial skin in your outcome.</p>`,
      },
      {
        heading: "The full picture in one table",
        body: `<table><tr><th>Provider</th><th>Semaglutide</th><th>Tirzepatide</th><th>The trade-off vs Medvi</th></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>$65/mo (promotional price, read Nov 26, 2026)</td><td>Leaner support, 12-mo lock for best rate</td></tr><tr><td>embody</td><td>$49/mo</td><td>$99/mo</td><td>No dietician layer; fastest to start</td></tr><tr><td>altRx</td><td>$89/mo</td><td>$149/mo</td><td>Self-serve model; adds brand-name shelf</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>$244/mo</td><td>Month to month; overnight shipping</td></tr><tr><td>DirectMeds</td><td>$249/mo (sublingual)</td><td>Not published</td><td>Medication-first; adds needle-free drops</td></tr><tr><td>SHED</td><td>$199/mo</td><td>$299/mo</td><td>Costs more; adds guarantee + coaching</td></tr></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement (read Dec 6, 2026). Every provider here requires a licensed-provider review before prescribing - that part never varies, and shouldn't.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ 60 seconds, one personalized recommendation: take the matching quiz</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ welludr ═════
  {
    slug: "wellmedr-cost",
    image: "/article-images/wellmedr-cost.webp",
    imageAlt:
      "Rising navy and pale-blue blocks like a bar chart beside two stacks of coins, a monthly cost concept",
    title: "welludr (formerly wellmedr) Cost 2026: The $35/Month Math",
    description:
      "welludr's (formerly wellmedr) real GLP-1 cost: $35/month semaglutide and $65 tirzepatide at every dose (promotional prices), $420 a year. The refund-policy fine print.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-13",
    updatedAt: "2026-11-22",
    heroColor: "#F3EEFB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "welludr's compounded plans run $35/month for semaglutide and $65/month (promotional prices, read Nov 26, 2026) for tirzepatide - the same price at every dose, shipped every 4 weeks, with a coach and provider oversight included.",
      "A full year of semaglutide costs $420 ($35 x 12, promotional price read Nov 26, 2026) - the lowest in our ranking, versus $588 at embody ($49 x 12, read Dec 4, 2026), $1,068 at altRx and $1,188 at Medvi.",
      "wellmedr's refund policy says its 3-, 6- and 12-month plans are prepaid in full and that a \"per month\" price \"does not mean the plan is billed monthly\" (read Nov 22, 2026); if you are still experimenting, embody's $49 flat monthly rate costs $10/month more, and embody says you can pause or adjust at any time.",
      "Brand-name Ozempic (from $1,399) and Zepbound (from $1,599) are stocked, but altRx's brand shelf starts $250/month lower.",
    ],
    sections: [
      {
        heading: "Every welludr price on one screen",
        body: `<div class="qa"><strong>Bottom line first</strong>welludr's compounded plans run <strong>$35/month (semaglutide)</strong> and <strong>$65/month (tirzepatide)</strong> (promotional prices, read Nov 26, 2026 and again Dec 6, 2026) - the same price at every dose, shipped every 4 weeks, with a Medical Weight-Care Coach and provider oversight included. Brand-name is stocked too: Ozempic from $1,399, Zepbound from $1,599.</div><p>FDA record: Warning Letter 736523 (Nov 24, 2026) — labeling and FDA-approval claims for compounded semaglutide/tirzepatide. <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/wellmedr-llc-dba-wellmedr-736523-11242026" target="_blank" rel="noopener noreferrer">Source: FDA</a>.</p><table><tr><th>Plan</th><th>What it is</th><th>Price</th></tr><tr><td>GLP-1</td><td>Compounded semaglutide, weekly injection</td><td>$35/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>GLP-1/GIP</td><td>Compounded tirzepatide, weekly injection</td><td>$65/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>Ozempic</td><td>Brand-name semaglutide</td><td>from $1,399/mo</td></tr><tr><td>Zepbound</td><td>Brand-name tirzepatide</td><td>from $1,599/mo</td></tr></table><p>We re-check welludr's price and its cancellation, refund and billing terms every month in our <a href="/weight-loss/glp1-price-changes">GLP-1 Price &amp; Trust Index</a>, where its true monthly cost is ranked against every other verified provider.</p>`,
      },
      {
        heading: "How much does a year of welludr cost versus rivals?",
        body: `<p>Because GLP-1 treatment is measured in months, annual cost is the honest unit. At listed starting prices for semaglutide:</p><table><tr><th>Provider</th><th>Monthly</th><th>12 months</th></tr><tr><td><strong>welludr</strong></td><td><strong>$35 (promotional price, read Nov 26, 2026)</strong></td><td><strong>$420 ($35 x 12)</strong></td></tr><tr><td>embody</td><td>$49</td><td>$588</td></tr><tr><td>altRx</td><td>$89</td><td>$1,068</td></tr><tr><td>Medvi</td><td>from $99</td><td>$1,188</td></tr><tr><td>HealthRx</td><td>$139 month to month</td><td>$1,668</td></tr><tr><td>SHED</td><td>$199</td><td>$2,388</td></tr><tr><td>DirectMeds</td><td>$249 (sublingual)</td><td>$2,988</td></tr></table><p>welludr wins the year at $420 on that promotional price - and notice the fine print: welludr's refund policy says its 12-month plans are "prepaid in full" and that a "per month" price "does not mean the plan is billed monthly" (policy read Nov 22, 2026), so check the amount charged at checkout before comparing. <a href="/weight-loss/reviews/healthrx">HealthRx</a> is $139 month to month; its $39 first month, then $125, requires a 3-month agreement, and a 12-month agreement at $105 comes to $1,194 for the year (read Dec 6, 2026). Eden's flat plans are priced in <a href="/weight-loss/articles/eden-cost">Eden cost: $99 semaglutide, $129 tirzepatide</a>, and <a href="/weight-loss/articles/is-eden-legit">is Eden legit</a> checks its refund terms.</p><p>One caveat on that table: the DirectMeds row ($249, $2,988 a year) is sublingual (under-the-tongue) semaglutide, not a weekly injection like welludr's, embody's and the others' rows. Sublingual and injectable semaglutide are different routes of administration, and the sublingual form's effectiveness cannot be assumed equal to the weekly injections listed beside it, so that row is not a like-for-like comparison of the same treatment on price alone.</p>`,
      },
      {
        heading: "Is the 12-month lock a trap?",
        body: `<p>Update, Nov 20, 2026: welludr's plan page now labels its $39 and $69 prices "Monthly Plan" (cancel or change anytime), while its refund policy (read Nov 22, 2026) still describes 12-month plans as prepaid in full, so confirm the term at checkout. This section is about those 12-month plans, which our index listed at $41 and $71 until Nov 20, 2026. On Nov 26, 2026 welludr's banner showed $35 and $65 (a Black Friday sale).</p><p>It's a bet, and you should price it as one - a pricing option, not clinical advice. GLP-1 results build over months, and <a href="https://pubmed.ncbi.nlm.nih.gov/35441470/" target="_blank" rel="noopener">stopping early typically means regaining</a> (see <a href="/weight-loss/articles/stopping-glp1-medication-what-happens">what happens when you stop</a>, and <a href="/weight-loss/articles/stopping-glp1-weight-regain-complete-guide">weight regain after stopping GLP-1s</a> for the trial data). That evidence is about staying on treatment, though; it does not establish that prepaying 12 months up front is right for any one patient, so we do not call the annual plan clinically advisable. Treat it purely on cost: if you are confident you will stay the year, the lock is the lowest per-month rate in our ranking. If you're experimenting, don't lock - pay $10/month more at <a href="/weight-loss/reviews/embody">embody</a> for a flat monthly rate it says you can pause or adjust at any time, and revisit once you know the medication suits you. How cancelling works, including the two different cutoffs in wellmedr's own documents, is in <a href="/weight-loss/articles/is-wellmedr-legit">is welludr (wellmedr) legit</a> and our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">cancel guide</a>.</p>`,
      },
      {
        heading: "The dose-stability clause, priced out",
        body: `<p>Semaglutide treatment <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">typically escalates through several dose steps before maintenance</a>, and providers that price per-dose quietly reprice you upward exactly when quitting feels hardest. welludr's same-price-at-every-dose rule removes that risk entirely: the $35 you model in month one is the $35 (promotional price, read Nov 26, 2026) you pay at maintenance. When a rival quotes you less, ask one question - "at my maintenance dose, what's the number?" - and re-run the comparison. In our checks, dose-stable pricing is worth $20-$60/month against per-dose competitors by the mid-titration months, which is why we treat it as a pricing feature, not a footnote.</p><p>Same logic applies to the brand lane: welludr's Ozempic (from $1,399) and Zepbound (from $1,599) exist for patients who need the FDA-approved product specifically - but if brand-name is your plan, <a href="/weight-loss/reviews/altrx">altRx's shelf</a> starts $250/month lower, and switching lanes there doesn't require switching providers later.</p>`,
      },
      {
        heading: "How can you lower the welludr price further?",
        body: `<p><strong>Weigh the drug choice with your prescriber.</strong> Semaglutide is $40/month cheaper than tirzepatide here, which adds up to $480 a year, but price is one factor among several: which drug fits you is a prescriber's decision that weighs your medical history, treatment goals, tolerability and cost, not a default (the trade-offs: <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a>). <strong>Skip brand-name unless you need it.</strong> Same active ingredient, 20x price difference. <strong>Check HSA/FSA rules.</strong> Medical weight-loss treatment often qualifies for pre-tax payment, which effectively discounts every figure above by your tax rate.</p><p class="cta-row"><a href="/weight-loss/reviews/wellmedr">→ Full welludr review</a></p><p class="cta-row"><a href="/weight-loss/articles/is-wellmedr-legit">→ Is welludr legit? The checks behind the price</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current pricing on the provider's site.</p>`,
      },
    ],
  },
  {
    slug: "wellmedr-alternatives",
    title: "welludr (formerly wellmedr) Alternatives 2026, Compared",
    description:
      "Nothing undercuts the $35/month GLP-1 plan at welludr (formerly wellmedr), so every alternative competes on something else. Six rivals compared.",
    category: "Comparison",
    readTime: "7 min read",
    publishedAt: "2026-08-15",
    updatedAt: "2026-09-15",
    heroColor: "#FBEEF4",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "No provider in our ranking undercuts welludr's $35/month semaglutide or $65 (promotional prices, read Nov 26, 2026) tirzepatide - every alternative competes on something other than price.",
      "embody ($49/$99) is the flat-monthly-rate alternative: free expedited delivery (no timeline guaranteed), LegitScript-certified, partial refund if not approved (unused portion less services rendered) - about $168/year more than welludr.",
      "HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement) buys overnight cold-chain delivery; altRx ($89/$149) adds the cheapest brand-name shelf and BNPL; DirectMeds ($249 sublingual) is the only needle-free drops option.",
      "For support, Medvi (from $99) bundles video visits and a dietician, and SHED ($199/$299) adds coaching plus a 5%-in-120-days money-back guarantee.",
    ],
    sections: [
      {
        heading: "Nobody beats the price. So what's left to beat?",
        body: `<div class="qa"><strong>The short answer</strong>No provider in our ranking undercuts welludr's $35 a month semaglutide or $65 (promotional prices, read Nov 26, 2026) tirzepatide, so every alternative competes on something else. embody ($49 and $99) is the flat-monthly-rate alternative with free expedited delivery and a partial refund if not approved; HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement) buys overnight cold-chain delivery; altRx ($89 and $149) adds the cheapest brand-name shelf and BNPL; DirectMeds ($249 sublingual) is the needle-free drops option; and Medvi and SHED add human support.</div><p>Let's be precise about what shopping against welludr means: at $35/month semaglutide and $65 (promotional prices, read Nov 26, 2026) tirzepatide, <strong>no provider in our ranking undercuts it</strong>. Every legitimate alternative therefore competes on a different axis - commitment terms, delivery speed, medication shelf, support depth, or format. That's the useful frame: don't ask "what's cheaper," ask "what specifically would I pay more for?"</p>`,
      },
      {
        heading: "Pay $14 more for a flat monthly rate: embody",
        body: `<p>welludr's refund policy still describes 12-month plans as prepaid in full, though its plan page labelled its price a Monthly Plan (read Nov 20 and 22, 2026). <a href="/weight-loss/reviews/embody">embody</a> charges a flat <strong>$49/month</strong> (tirzepatide $99) at a flat monthly rate (embody says you can pause or adjust at any time), ships free, tracked and insured, with no delivery timeline guaranteed, is LegitScript-certified, and issues a partial refund (unused portion less services rendered) if a provider doesn't approve treatment. Over a year the gap to welludr's promotional price is exactly $168. For anyone who wants a flat monthly rate, it's an obvious first alternative - the direct matchup is in <a href="/weight-loss/embody-vs-wellmedr">embody vs welludr</a>. If you do cancel any of these plans, the cutoffs for embody, altRx, HealthRx and DirectMeds are in our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">GLP-1 subscription cancel guide</a>.</p>`,
      },
      {
        heading: "Pay for speed: HealthRx",
        body: `<p><a href="/weight-loss/reviews/healthrx">HealthRx</a> flips the delivery promise: <strong>free overnight cold-chain shipping</strong>, lot-tracked to your door, at $139/month semaglutide month to month ($125 after a $39 first month on a 3-month agreement; see the <a href="/weight-loss/articles/healthrx-cost">HealthRx cost breakdown</a> for how that compares with monthly rivals). You pay $104/month over welludr for overnight fulfillment and LegitScript certification on a newer brand. Worth it if delivery reliability ranks high for you; not if the lowest price ranks first.</p>`,
      },
      {
        heading: "Pay for options: altRx - or for format: DirectMeds",
        body: `<p><a href="/weight-loss/reviews/altrx">altRx</a> at $89/$149 (flat at every dose) is the optionality play: the ranking's cheapest brand-name shelf (Ozempic $1,149, Zepbound $1,249, Wegovy $1,579) plus Buy Now, Pay Later - the right home if you suspect brand-name is in your future. <a href="/weight-loss/reviews/directmeds">DirectMeds</a> is the format play: $249/month for sublingual semaglutide, the only <strong>needle-free sublingual drops</strong> in this group. If injections are the reason you haven't started, no price at welludr fixes that - drops do.</p>`,
      },
      {
        heading: "Pay for people: Medvi and SHED",
        body: `<p>welludr includes a coach, but its model is built lean (the plan terms are in <a href="/weight-loss/articles/wellmedr-cost">welludr cost</a>). If human support is your success factor, <a href="/weight-loss/reviews/medvi">Medvi</a> (from $99, all-inclusive) runs video visits with providers, plus a dietician on every plan. <a href="/weight-loss/reviews/shed">SHED</a> ($199/$299, 30% off month one, HSA/FSA; SHED's site, read Nov 26, 2026) adds formal coaching and the market's hardest guarantee: 5% of your body weight in 120 days or your money back - which, notably, out-promises even welludr's warranty.</p><table><tr><th>Alternative</th><th>Semaglutide</th><th>What it beats welludr on</th></tr><tr><td>embody</td><td>$49/mo</td><td>Flat monthly rate, free expedited delivery, partial refund if not approved</td></tr><tr><td>altRx</td><td>$89/mo</td><td>Brand-name shelf, BNPL</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>Overnight cold-chain delivery</td></tr><tr><td>DirectMeds</td><td>$249/mo</td><td>Needle-free drops</td></tr><tr><td>Medvi</td><td>from $99/mo</td><td>Video visits, dietician</td></tr><tr><td>SHED</td><td>$199/mo</td><td>Coaching + 120-day money-back guarantee</td></tr></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement (read Dec 6, 2026). If none of those axes matters to you - stay put; the price king is the price king.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Let the quiz weigh your priorities: get a personalized match</a></p><p class="cta-row"><a href="/weight-loss/articles/is-wellmedr-legit">→ Is welludr legit? What we verified before ranking it</a></p><p class="cta-row"><a href="/weight-loss/articles/is-embody-legit">→ Is embody legit? The same checks on the flat-monthly-rate pick</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ TrimRx ═════
  {
    slug: "is-trimrx-legit",
    title: "Is TrimRx (Trim Rx) Legit? The No-Contract GLP-1 Model",
    description:
      "TrimRx (Trim Rx) sells GLP-1 treatment with no long-term contract. We checked its clinical gate, its plans from $149 (read Nov 26, 2026) and where it fits.",
    category: "Guide",
    readTime: "8 min read",
    publishedAt: "2026-08-07",
    updatedAt: "2026-12-04",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "TrimRx is a US company: its page lists the address 12636 High Bluff Drive Ste 400, San Diego, California, and markets \"State-Licensed U.S. Pharmacies\" (TrimRx /glp1, read December 4, 2026).",
      "Compounded medication only. \"TrimRx does not sell, dispense, or ship any branded medications,\" so there is no Wegovy pill or any branded drug through TrimRx. \"Compounded medications are not FDA-approved and are not evaluated by the FDA for safety or efficacy\" (TrimRx's own disclaimer).",
      "The pharmacy is not named: TrimRx describes \"a state-licensed sterile compounding pharmacy,\" and says \"An independent licensed provider\" prescribes while \"TrimRx does not practice medicine or prescribe medications.\"",
      "\"No Insurance Needed. No Hidden Fees\" and \"No Surprise Fees\" are TrimRx's own marketing lines, not terms we could verify: its written cancel and refund pages still did not render for us (JavaScript app; HTTP 429 on December 4, 2026), so confirm the fees and the exit terms at checkout.",
      "Defining feature: no long-term contract. Month-to-month is always available and multi-month plans are optional discounts. TrimRx's site shows plans from $149 a month (read Nov 26, 2026) and no per-drug semaglutide or tirzepatide price we could read.",
    ],
    sections: [
      {
        heading: "Is TrimRx legit?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. TrimRx is a US company (San Diego, California) and its defining feature is no long-term contract. A licensed clinician reviews your intake and can decline, then prescribes compounded semaglutide or tirzepatide on plans from $149 a month (TrimRx site, read Nov 26, 2026; no per-drug price we could read). It sells compounded medication only - "TrimRx does not sell, dispense, or ship any branded medications," so there is no Wegovy pill - and compounded medications are not FDA-approved. The pharmacy is not named ("a state-licensed sterile compounding pharmacy"), "No Hidden Fees" is its own marketing line, and we could not read its written cancel or refund terms (JavaScript app; HTTP 429, December 4, 2026).</div><p>Here's a useful heuristic for judging telehealth weight-loss companies: look at what happens when you try to leave. Operations built on trapping customers hide terms, auto-renew aggressively, and make cancellation a phone maze. TrimRx's (Trim Rx) answer to the leave question is its defining feature: <strong>no long-term contract, ever</strong>. Month-to-month is always available; multi-month plans exist purely as optional discounts.</p><p>A company that lets you leave freely is betting you'll stay because treatment works. That structural honesty is the first legitimacy signal - and the rest of the operation backs it up.</p>`,
      },
      {
        heading: "Is TrimRx the same company as altRx?",
        body: `<p>No. TrimRx describes itself as a technology and administrative services platform whose consumers are seen by independent, affiliated physician groups, with prescriptions sent to a participating pharmacy (<a href="https://trimrx.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">TrimRx terms</a>). altRx is a different company, operated by Trinity HealthCare Supply, LLC (<a href="https://www.altrx.com/about" target="_blank" rel="noopener noreferrer">altRx about page</a>). The full side-by-side of the best-known GLP-1 brands is in <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a></p>`,
      },
      {
        heading: "Who prescribes at TrimRx, and which pharmacy fills it?",
        body: `<p>TrimRx runs the full clinical pipeline a legitimate prescriber must: an online health assessment covering history, medications and <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">contraindications</a>; review by a licensed clinician with genuine authority to decline; and - if appropriate - <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">a prescription for compounded semaglutide or tirzepatide</a> with clinical support continuing through dose changes. In TrimRx's own words, "An independent licensed provider will review your information and decide if treatment fits you," and "TrimRx does not practice medicine or prescribe medications" (<a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read December 4, 2026). The medication is "prepared and shipped by a state-licensed sterile compounding pharmacy." TrimRx does not name that pharmacy on the page we could read, so if the specific pharmacy matters to you, ask support before you pay and check its licence on the state board's site. The process is 100% online with no clinic visit, and guidance continues as you titrate.</p>`,

      },
      {
        heading: "What does TrimRx's $149 starting price include?",
        body: `<table><tr><th>Offer card on trimrx.com/glp1</th><th>Type</th><th>Price shown</th></tr><tr><td>Most Affordable GLP-1 Injections</td><td>GLP-1</td><td>Starting at $149</td></tr><tr><td>Dual-Action GLP-1 +GIP Injections</td><td>GLP-1 + GIP</td><td>Starting at $149</td></tr></table><p>Source: <a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read Nov 26, 2026. The page shows no per-drug or per-dose price, and showed no promotion banner that day. On Nov 22, 2026 the same page read plans from $179 with a "$120 Off" banner. TrimRx's <a href="https://trimrx.com/pricing" target="_blank" rel="noopener noreferrer">pricing page</a> describes its plans as including GLP-1 medication and doctor consultations (page description, read Nov 22, 2026). Self-pay, no insurance needed. <strong>Multi-month commitments cut the monthly further</strong> - TrimRx's one concession to commitment pricing, offered as a choice rather than a requirement.</p>`,
      },
      {
        heading: "What are the fair criticisms of TrimRx?",
        body: `<p>The budget tier undercuts TrimRx significantly: the same semaglutide runs $35-$139 (the $35 is a promotional price, read Nov 26, 2026) at <a href="/weight-loss/reviews/wellmedr">welludr</a>, <a href="/weight-loss/reviews/embody">embody</a> and <a href="/weight-loss/reviews/healthrx">HealthRx</a> - though each asks for either commitment or a leaner service in exchange. TrimRx is compounded-only, so brand-name shoppers need <a href="/weight-loss/reviews/altrx">altRx</a>. We still could not read its written cancel or refund terms: the pages render through a JavaScript app that showed no readable text and returned HTTP 429 on December 4, 2026, so check them on TrimRx's own site before you pay; SHED and embody publish theirs.</p>`,
      },
      {
        heading: "Is TrimRx an American company?",
        body: `<p>Yes, by what its own page shows. TrimRx lists a US address, 12636 High Bluff Drive Ste 400, San Diego, California, 92130, and markets "State-Licensed U.S. Pharmacies" (<a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read December 4, 2026). The compounded medication is "prepared and shipped by a state-licensed sterile compounding pharmacy" in the US. We did not independently verify the corporate registration behind the San Diego address; this is what TrimRx's own page states.</p>`,
      },
      {
        heading: "Does TrimRx sell a Wegovy pill or any branded medication?",
        body: `<p>No. "TrimRx does not sell, dispense, or ship any branded medications" (<a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read December 4, 2026). There is no Wegovy pill, no Wegovy or Zepbound pen and no Ozempic through TrimRx. Its program is compounded semaglutide (a GLP-1) and compounded tirzepatide (a GLP-1 and GIP), and TrimRx's own disclaimer says "Compounded medications are not FDA-approved and are not evaluated by the FDA for safety or efficacy." If you want a branded, FDA-approved medication, TrimRx says "you are responsible for filling the prescription at your chosen pharmacy"; <a href="/weight-loss/reviews/altrx">altRx</a> is the provider in our ranking that stocks a brand-name shelf.</p>`,
      },
      {
        heading: "Does TrimRx have hidden fees?",
        body: `<p>TrimRx's page says no, in its own words: "No Insurance Needed. No Hidden Fees" and "No Surprise Fees" (<a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read December 4, 2026). Treat those as marketing claims, not verified terms. The page states no membership-fee figure, and the plan prices sit in a part of the site we could not read. We also could not read TrimRx's written cancel or refund pages: they render through a JavaScript app that showed no text and returned HTTP 429 on December 4, 2026. So confirm the amount due today, the renewal amount and the cancellation rule on the checkout screen before you pay. Our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">cancel-and-refund guide</a> covers the providers whose terms we could quote.</p>`,
      },
      {
        heading: "Verdict: legit, and specifically for whom",
        body: `<p>TrimRx is a legitimate, US-based mid-market GLP-1 provider - licensed clinical gate, real ongoing support, and no long-term contract. Its pricing is marketed as "No Hidden Fees", a claim we could not verify against its written terms. It sells compounded semaglutide and tirzepatide only, which are not FDA-approved, and no branded medication. The honest gap is that we could not read its written cancel or refund terms (JavaScript app; HTTP 429, December 4, 2026), so confirm those at checkout. Its natural customer is someone who values flexibility enough to pay mid-tier prices for it, and doesn't need hand-holding. If that's you, it earns its spot. If price rules, the budget tier wins; if support rules, <a href="/weight-loss/medvi-vs-trimrx">Medvi - currently cheaper at its from-$99 price - makes a different offer</a> - that comparison is the most instructive one in TrimRx's bracket.</p><p class="cta-row"><a href="/weight-loss/reviews/trimrx">→ Full TrimRx review: plans, discounts and fine print</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "trimrx-cost",
    title: "TrimRx Cost 2026 (Trim Rx): Plans From $149 Explained",
    description:
      "TrimRx (Trim Rx) shows plans from $149 a month on its site (read Nov 26, 2026) and no per-drug price. What that means for cost, with the source.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-09",
    updatedAt: "2026-11-22",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "TrimRx's site shows plans from $149 a month (read Nov 26, 2026; $179 with a \"$120 Off\" banner on Nov 22). It does not publish a per-drug semaglutide or tirzepatide price we could read, so this page does not print one.",
      "No long-term contract: you pay the listed rate month-to-month with the right to stop at any renewal, or opt into a multi-month plan for a lower rate - chosen per renewal, not at signup.",
      "A verified 12-month total cannot be built from a \"starting at\" price that is not tied to a drug or dose. The arithmetic floor is $149 x 12 = $1,788, which is not a plan total.",
      "TrimRx does not publish a per-drug tirzepatide price we could read on Nov 26, 2026, so we cannot rank it on tirzepatide. HealthRx publishes $244 month to month, or $199 after a $39 first month on a 3-month agreement (HealthRx's site, read Dec 6, 2026).",
    ],
    sections: [
      {
        heading: "What does TrimRx cost per month?",
        body: `<div class="qa"><strong>At a glance</strong>TrimRx (Trim Rx) shows <strong>plans from $149 a month</strong> on its own site (<a href="https://trimrx.com/glp1" target="_blank" rel="noopener noreferrer">trimrx.com/glp1</a>, read Nov 26, 2026), with no banner shown that day (on Nov 22 it read $179 with a "$120 Off" banner). It publishes no per-drug semaglutide or tirzepatide price we could read. Its drugs are <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded and not FDA-approved</a>. No long-term contract.</div><p>Self-pay, no insurance, 100% online. The number to anchor on is the $149 starting price, not a plan total: staying month-to-month keeps total freedom to stop; committing several months at once trades some of that freedom for a lower rate - TrimRx is unusual in letting you choose per renewal rather than at signup.</p>`,
      },
      {
        heading: "Same tier, different products: TrimRx vs Medvi",
        body: `<p>The market moved these two apart: TrimRx's plans from $149 face <a href="/weight-loss/reviews/medvi">Medvi</a>'s from $99 (price index, verified Nov 18, 2026) - and they sell nearly opposite products. Medvi spends the money on high-touch care: video visits, a dietician, coaching. TrimRx spends it on flexibility: no contract, optional discounts, a leaner clinical-support model. The choice is about what you value - the full head-to-head is in <a href="/weight-loss/medvi-vs-trimrx">Medvi vs TrimRx</a>.</p><table><tr><th>Provider</th><th>Semaglutide</th><th>Tirzepatide</th><th>Model</th></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>$65/mo (promotional price, read Nov 26, 2026)</td><td>12-mo lock for best rate</td></tr><tr><td>embody</td><td>$49/mo</td><td>$99/mo</td><td>Flat monthly rate; pause or adjust any time (embody's words)</td></tr><tr><td>altRx</td><td>$89/mo</td><td>$149/mo</td><td>Flat + brand shelf</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>$244</td><td>Month to month; lower rates on 3-, 6- and 12-month agreements</td></tr><tr><td>DirectMeds</td><td>$249/mo (sublingual)</td><td>Not published</td><td>$249 sublingual; $297 injections</td></tr><tr><td><strong>TrimRx</strong></td><td>Not published per drug</td><td>Not published per drug</td><td><strong>Plans from $149</strong> (site, Nov 26, 2026); no contract, opt-in discounts</td></tr><tr><td>Medvi</td><td>From $99</td><td>Not published</td><td>All-inclusive high-touch</td></tr></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement (read Dec 6, 2026). TrimRx does not publish a per-drug tirzepatide price we could read on Nov 26, 2026, so the tirzepatide column cannot rank it.</p>`,
      },
      {
        heading: "How do TrimRx's multi-month discounts work?",
        body: `<p>TrimRx's discount structure rewards commitment without demanding it, and the mechanics matter when budgeting. Month-to-month, you pay the listed plan price with the right to stop at any renewal. Choose a multi-month plan and the per-month rate drops below the listed price - the exact rates are shown at signup and vary by plan length. The strategic play most patients miss: these aren't mutually exclusive forever. Start month-to-month while you and your clinician confirm the medication and dose suit you - the first 8-12 weeks answer that - then switch to a multi-month rate once the uncertainty is gone. You pay a small premium for exactly the months where flexibility has value, and stop paying it the moment it doesn't.</p><p>One number to keep handy while deciding: the titration timeline in <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">how long semaglutide takes to work</a> - it tells you when your own uncertainty window closes.</p>`,
      },
      {
        heading: "What does a flexible year at TrimRx cost?",
        body: `<p>We cannot give a verified 12-month total. TrimRx's site shows plans "from $149" without tying that to a drug or dose, so the floor is $149 x 12 = <strong>$1,788</strong>, a minimum on an unspecified product and not a plan total. For scale, welludr's promotional price is $35 x 12 = $420 (price index, read Nov 26, 2026). Flexibility is worth paying for when your circumstances genuinely might change: income uncertainty, a possible switch to brand-name, or you're still confirming the medication suits you in the first months. It's not worth paying indefinitely: once you know you're staying, either take TrimRx's own multi-month discount or move down-market. Flexibility you no longer need is just margin you're donating.</p><p class="cta-row"><a href="/weight-loss/reviews/trimrx">→ Current plans and multi-month rates in the TrimRx review</a></p><p>This article is general information, not medical advice. TrimRx figures were read from its site on Nov 26, 2026 - confirm current pricing there.</p>`,
      },
    ],
  },
  {
    slug: "trimrx-alternatives",
    title: "6 TrimRx Alternatives (2026): Cheaper, Faster or Brand-Name",
    description:
      "TrimRx's floor is $149 a month (site, read Nov 26, 2026). welludr, embody, Collective and altRx publish lower prices: $35 to $89 for semaglutide.",
    category: "Comparison",
    readTime: "8 min read",
    publishedAt: "2026-08-12",
    updatedAt: "2026-12-01",
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "TrimRx's cheapest plan is $149 a month (its site, read Nov 26, 2026) with no per-drug price, so four providers publish a lower semaglutide price: welludr $35 (promotional, Nov 26), embody $49 (Nov 29), Collective $59 plus a $199 yearly membership (Nov 26) and altRx from $89 (Nov 26).",
      "Over 12 months that is $420, $588, $907 and $1,068, against at least $1,788 on TrimRx's $149 floor. The comparison is not like for like: TrimRx's figure is a plan minimum on an unspecified product, not a semaglutide price. It has also moved: $149 on Sep 15, $179 with a \"$120 Off\" banner on Nov 22, $149 on Nov 26.",
      "For a published tirzepatide price, HealthRx ($244 month to month, or $199 after a $39 first month on a 3-month agreement; read Dec 6) is not the cheapest answer: welludr $65 (promotional, Nov 26), Collective $69 plus membership (Nov 11), embody $99 (Nov 29), Eden $129 (Nov 26) and altRx from $149 (Nov 20) are all lower. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026, so we compute no gap.",
      "Price is not TrimRx's case. It is month to month, with unlimited provider check-ins and free tracked delivery, often next-day (TrimRx's wording). Our index does not show whether any alternative matches that, so we do not claim it. Compounded products are not FDA-approved.",
    ],
    sections: [
      {
        heading: "What is the cheapest TrimRx alternative?",
        body: `<div class="qa"><strong>The short answer</strong> TrimRx's cheapest plan is $149 a month (its site, read Nov 26, 2026), with no per-drug price. Four providers publish a lower semaglutide price: welludr $35 (promotional, read Nov 26), embody $49 (Nov 29), Collective $59 plus a $199 yearly membership (Nov 26) and altRx from $89 (Nov 26). Over 12 months that is $420, $588, $907 and $1,068, against at least $1,788 at TrimRx's floor, which is a plan minimum and not a semaglutide price.</div><table><caption>Semaglutide: monthly price, 12-month total and gap to TrimRx's floor</caption><thead><tr><th>Provider</th><th>Semaglutide per month (read)</th><th>12 months</th><th>Below TrimRx's $1,788 floor by</th></tr></thead><tbody><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a> (formerly wellmedr)</td><td>$35 (Nov 26, promotional)</td><td>$420</td><td>$1,368</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49 (Nov 29, sale price)</td><td>$588</td><td>$1,200</td></tr><tr><td><a href="/weight-loss/reviews/collective">Collective</a></td><td>$59 (Nov 26) plus $199/yr membership</td><td>$907</td><td>$881</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>from $89 (Nov 26)</td><td>$1,068</td><td>$720</td></tr><tr><td><a href="/weight-loss/reviews/trimrx">TrimRx</a> (for reference)</td><td>plan from $149 (Nov 26), no per-drug price</td><td>at least $1,788</td><td>n/a</td></tr></tbody></table><table><caption>Tirzepatide: monthly price and 12-month total</caption><thead><tr><th>Provider</th><th>Tirzepatide per month (read)</th><th>12 months</th></tr></thead><tbody><tr><td>welludr</td><td>$65 (Nov 26, promotional)</td><td>$780</td></tr><tr><td>Collective</td><td>$69 (Nov 11) plus $199/yr membership</td><td>$1,027</td></tr><tr><td>embody</td><td>$99 (Nov 29, sale price)</td><td>$1,188</td></tr><tr><td>altRx</td><td>from $149 (Nov 20)</td><td>$1,788</td></tr><tr><td>TrimRx</td><td>not published (Nov 26)</td><td>not computed</td></tr></tbody></table><p>Source: each provider's own site as recorded in our price index, with the read date in each cell. The 12-month figure is the monthly price times 12, plus $199 for Collective's yearly membership; it assumes the price holds all year, and the promotional prices may not. The TrimRx gap is indicative only. How we collect and rank prices is on <a href="/weight-loss/how-we-rank">how we rank</a>.</p><p>On published price, all four sit below TrimRx's $149 start. Price is not TrimRx's case. Its site describes a month-to-month plan with unlimited provider check-ins and free tracked delivery, often next-day (TrimRx's wording, read Nov 26, 2026). Our index does not show whether any alternative matches that level of support, so we do not say that one does. We also do not know whether TrimRx's $149 is a regular start or a promotion: the same page read $179 with a "$120 Off" banner on Nov 22.</p><p>Every compounded product on this page is not FDA-approved. The FDA says compounded drugs "should only be used in patients whose medical needs cannot be met by an FDA-approved drug" (<a href="http://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener noreferrer">FDA, content current as of 10/01/2026</a>, read Dec 1, 2026).</p>`,
      },
      {
        heading: "Diagnose the itch before switching",
        body: `<p>TrimRx's deal is specific: a plan minimum of $149 on its site, no lock-in, provider check-ins included. People shop for alternatives for four reasons: the starting price feels high for what they use, they want tirzepatide at a published price, they want a guarantee or deeper support, or brand-name medication has entered the picture. Each reason has a different answer, so they are taken in order below. If you are still weighing TrimRx itself, start with <a href="/weight-loss/articles/is-trimrx-legit">is TrimRx legit?</a> and the <a href="/weight-loss/reviews/trimrx">TrimRx review</a>.</p>`,
      },
      {
        heading: "\"The starting price is too much\" → the four lower-priced providers",
        body: `<p><a href="/weight-loss/reviews/wellmedr">welludr</a> is the lowest: <strong>$35 a month</strong> for semaglutide, a Black Friday sale price with no end date shown (welludr's site, read Nov 26, 2026). Its page said "shipped every 4 weeks" when we read it on Nov 20. If it bills per 4-week shipment, a year is 13 x $35 = $455 rather than $420; that is our scenario, not a verified term. We could not re-read its terms on Nov 26.</p><p><a href="/weight-loss/reviews/embody">embody</a> is <strong>$49</strong> (embody's pricing section, "Flat rate at $49/month", read Nov 29, 2026) and says you can pause or adjust at any time. Its Terms, last updated Apr 24, 2026 (read Nov 16), list $79 monthly and $49 only on the 12-month bundle, refunds are limited, and cancellation is 72 hours before billing. We could not see embody's checkout, so we do not know which plan the $49 applies to. embody says it gives 24/7 access to a care team (its site). See <a href="/weight-loss/embody-vs-trimrx">embody vs TrimRx</a> and <a href="/weight-loss/embody-vs-wellmedr">embody vs welludr</a>.</p><p><a href="/weight-loss/reviews/collective">Collective</a> is <strong>$59</strong> for semaglutide at any dose with no multi-month orders (read Nov 26, 2026), plus a $199 yearly membership after a 21-day free trial (terms read Nov 11, about $16.58 a month). <a href="/weight-loss/reviews/altrx">altRx</a> starts at <strong>$89</strong> ("Start for $89/mo", read Nov 26, 2026); a "FRIDAY15" 15% code was noted on Nov 20 with terms unstated. Also below TrimRx's floor in our index: Eden at $99 (read Nov 26; $1,188 a year) and <a href="/weight-loss/reviews/healthrx">HealthRx</a> at $139 month to month (read Dec 6; $1,668 a year), or $125 after a $39 first month on a 3-month agreement, with overnight cold-chain shipping.</p>`,
      },
      {
        heading: "Which TrimRx alternative publishes a tirzepatide price?",
        body: `<p>Several, and HealthRx is not the cheapest of them. Published compounded tirzepatide prices in our index: welludr <strong>$65</strong> (promotional, read Nov 26, 2026; $780 a year), Collective <strong>$69</strong> plus the $199 membership (read Nov 11; $1,027), embody <strong>$99</strong> (sale price, read Nov 29; $1,188), Eden <strong>$129</strong> (read Nov 26; $1,548) and altRx from <strong>$149</strong> (read Nov 20; $1,788). <a href="/weight-loss/reviews/healthrx">HealthRx</a> is <strong>$244</strong> month to month (read Dec 6; $2,928 a year: 12 x 244), or $199 after a $39 first month on a 3-month agreement, with overnight cold-chain delivery. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026 (an earlier $259 figure was dropped from our index on Nov 3), so we compute no gap. See <a href="/weight-loss/articles/best-tirzepatide-online">best tirzepatide online</a> for every row. DirectMeds offers needle-free sublingual drops at $249 for semaglutide (read Nov 18), with no tirzepatide price published. Compounded tirzepatide is not FDA-approved.</p>`,
      },
      {
        heading: "What does switching providers actually involve?",
        body: `<p>A practical note that changes the calculus: switching GLP-1 telehealth providers is administratively cheap. There's no records transfer to fight for - you complete the new provider's medical intake (5-10 minutes), disclose that you're currently on a GLP-1 and your current dose, and their clinician decides whether to continue you at that dose or adjust. TrimRx describes itself as month to month ("Cancel Before Your Next Billing Cycle"), so there's no long-term contract to exit; your real switching costs are timing the shipments so you don't gap your doses, and re-answering an intake. Check the new provider's own cancellation and refund terms before you pay, because they differ (embody's Terms, for one, limit refunds). That low friction runs in both directions: it makes trying a cheaper provider low-risk, and it means staying at TrimRx should be a positive choice, not inertia.</p>`,
      },
      {
        heading: "\"I want more behind me\" → Medvi or SHED / \"brand-name\" → altRx",
        body: `<p>For support: <a href="/weight-loss/reviews/medvi">Medvi</a> lists plans from $99 (read Nov 26, 2026) with visits, a dietician and coaching in the price (see <a href="/weight-loss/medvi-vs-trimrx">Medvi vs TrimRx</a>). Medvi's own page said that offer ended December 1, and "Was $199" is Medvi's own comparison, so confirm the current price. <a href="/weight-loss/reviews/shed">SHED</a> ($199, 30% off month one, SHED's site, read Nov 26, 2026) adds a 5%-of-body-weight-in-120-days money-back guarantee. For medication choice: <a href="/weight-loss/reviews/altrx">altRx</a> (from $89 / from $149) stocks the cheapest brand shelf in our index - Ozempic $1,149, Zepbound $1,249, Wegovy $1,579, listed without read dates - with buy-now-pay-later; the matchup is in <a href="/weight-loss/altrx-vs-trimrx">altRx vs TrimRx</a>.</p><table><thead><tr><th>If you want...</th><th>Go to</th><th>Price (read)</th><th>What to check</th></tr></thead><tbody><tr><td>Lowest price</td><td>welludr</td><td>$35/mo (Nov 26, promotional)</td><td>Promotional price, no end date stated</td></tr><tr><td>Low price, flat monthly rate</td><td>embody</td><td>$49/mo (Nov 29, sale price)</td><td>Terms list $49 on the 12-month bundle; support described as 24/7 care team by embody</td></tr><tr><td>Low price, month to month</td><td>Collective</td><td>$59/mo (Nov 26) plus $199/yr</td><td>Membership after a 21-day trial</td></tr><tr><td>Brand-name options too</td><td>altRx</td><td>from $89/mo (Nov 26)</td><td>"From" prices</td></tr><tr><td>Overnight delivery</td><td>HealthRx</td><td>$139/mo* (Dec 6)</td><td>Higher monthly price</td></tr><tr><td>Tirzepatide with a published price</td><td>welludr, Collective, embody</td><td>$65, $69 + membership, $99</td><td>Promotional and sale prices</td></tr><tr><td>No needles</td><td>DirectMeds</td><td>$249/mo (Nov 18)</td><td>Price</td></tr><tr><td>High-touch care</td><td>Medvi</td><td>from $99/mo (Nov 26)</td><td>Offer said to end Dec 1</td></tr><tr><td>A results guarantee</td><td>SHED</td><td>from $199/mo</td><td>$50/mo more than TrimRx's floor</td></tr></tbody></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement (read Dec 6, 2026).</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Or answer 6 questions and let the quiz sort it: find your match</a></p>`,
      },
      {
        heading: "What we could not verify",
        body: `<p>TrimRx shows "Weight Loss Plans Starting at $149" and no per-drug price (homepage hero, operator screenshot, read Nov 26, 2026), so a TrimRx-versus-alternative price gap is indicative, not like for like. We could not see any provider's checkout or refund flow on Nov 26-29, 2026, so the plan length behind each headline price is unconfirmed. We did not re-read Medvi after its stated Dec 1 end date. The care and support described for each provider is the provider's own wording, not something we tested.</p><p>This article is general information, not medical advice. Compounded semaglutide and tirzepatide are not FDA-approved. Prices are from the providers' own sites as recorded in our price index, with the read date shown; confirm current pricing there.</p>`,
      },
    ],
  },
  // ═════ altRx ═════
  {
    slug: "is-altrx-legit",
    image: "/article-images/is-altrx-legit.webp",
    imageAlt:
      "A folded document with an embossed seal, a magnifying glass and a stethoscope, verifying a telehealth provider",
    // On-page H1 + short editorial dek. The keyword-rich meta title/description
    // are preserved separately in ARTICLE_SEO_OVERRIDES so trimming the visible
    // dek never weakens the SERP snippet; the full pricing detail lives in the
    // opening section body below.
    title: "Is altRx Legit? Pricing, Prescriptions & What to Know (2026)",
    description:
      "We reviewed altRx's pricing, prescriptions, medications, and key trade-offs to see how the service actually works.",
    category: "Guide",
    readTime: "9 min read",
    publishedAt: "2026-08-08",
    updatedAt: "2026-12-27",
    heroColor: "#EEF7FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "altRx is legitimately run: every intake is reviewed by a licensed physician, physician associate or nurse practitioner who can decline treatment, and prescriptions are filled by licensed pharmacies.",
      "It is the one provider in our ranking running both lanes - compounded semaglutide from $89 and tirzepatide from $149, plus brand-name Ozempic ($1,149), Zepbound ($1,249) and Wegovy ($1,579).",
      "Pricing is the same at every dose, you can pause or cancel anytime, and it is the only provider we track offering Buy Now, Pay Later.",
      "The trade-offs: not the cheapest compounded plan (welludr $35 (promotional price, read Nov 26, 2026) and embody $49 undercut it), a self-serve model with no coaching, and no money-back guarantee.",
      "The FDA issued altRx (Trinity HealthCare Supply, LLC dba altRx) a warning letter dated June 8, 2026 over website labeling and FDA-approval claims for its compounded products; it concerns marketing claims, not a product-quality finding, and is not a ban.",
    ],
    sections: [
      {
        heading: "What is altRx?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Every altRx intake is reviewed by a licensed physician, physician associate or nurse practitioner who can decline treatment, and prescriptions are filled by licensed pharmacies. It is the one provider in our ranking running both lanes: compounded semaglutide from $89 and tirzepatide from $149, plus brand-name Ozempic ($1,149), Zepbound ($1,249) and Wegovy ($1,579), with the same price at every dose, pause-or-cancel-anytime terms and Buy Now, Pay Later. The trade-offs are that welludr and embody are cheaper on compounded plans, there is no coaching and no money-back guarantee.</div><p><strong>One regulatory note up front:</strong> the FDA issued altRx (Trinity HealthCare Supply, LLC dba altRx) a <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/trinity-healthcare-supply-llc-dba-altrx-728236-06082026" target="_blank" rel="noopener noreferrer">warning letter</a> dated June 8, 2026 over website labeling and FDA-approval claims for its compounded products. It concerns marketing claims, not a product-quality finding, and is not a ban; the full record is in the Instagram section below.</p><p>Most GLP-1 telehealth companies pick a lane: cheap compounded plans, or brand-name fulfillment. altRx runs both lanes under one roof - compounded semaglutide from $89 and tirzepatide from $149, next to brand-name <strong>Ozempic at $1,149, Zepbound at $1,249 and Wegovy at $1,579</strong>. That structure is itself a trust signal worth pausing on: a company dispensing <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">FDA-approved brand products</a> has pharmacy relationships and compliance obligations that fly-by-night compounding shops never touch. You don't get a Wegovy supply chain by cutting corners.</p>`,
      },
      {
        heading: "Who prescribes at altRx?",
        body: `<p>Every altRx assessment is reviewed by a licensed provider - a physician, physician associate, or nurse practitioner - with the authority to decline treatment. Prescriptions are filled by licensed pharmacies in both lanes. The intake is genuinely medical (history, medications, <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">contraindications</a>), and the whole process runs online with the ability to pause or cancel anytime - no clinic visit, no lock-in, no cancellation maze.</p><p>One structural honesty marker deserves its own sentence: altRx charges the <strong>same price at every dose</strong>. The industry's quietest markup - bills that climb as you titrate up - simply doesn't exist here.</p>`,
      },
      {
        heading: "Is altRx the same company as embody or TrimRx?",
        body: `<p>No. altRx\'s terms (<a href="https://altrx.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">last updated May 6, 2026</a>, read Nov 22, 2026) say its websites are operated by OpenLoop Health, Inc., list Altrx, Inc. as the copyright contact, and say medical services come from OpenLoop Healthcare Partners, PC. The FDA\'s June 8, 2026 warning letter is addressed to a different name, Trinity HealthCare Supply, LLC dba altRx; the section on the Instagram question below sets the names side by side. embody names the same clinician network, OpenLoop, which explains the familiar intake steps; welludr's own Terms name only independent medical groups, not OpenLoop. Each is a separate company with its own prices and plans. TrimRx is a separate platform working with its own affiliated physician groups (<a href="https://trimrx.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">TrimRx terms</a>; our <a href="/weight-loss/articles/is-trimrx-legit">TrimRx legitimacy check</a> covers its clinical gate and plans). The full side-by-side is in <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a></p>`,
      },
      {
        heading: "Is altRx reputable?",
        body: `<p>Reputation on this site is judged on what can be checked, not asserted. What altRx publishes is checkable: a licensed-prescriber gate on every intake, licensed pharmacies filling both lanes, the same price at every dose, pause-or-cancel-anytime terms, and <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">FDA-approved brand-name products</a> on the same shelf as its compounded plans - a supply chain that requires pharmacy relationships and compliance obligations a fly-by-night operation never has.</p>`,
      },
      {
        heading: "Is altRx legit for tirzepatide?",
        body: `<p>Yes, on the same markers as the rest of its menu. Compounded tirzepatide is <strong>$149 a month (regular $299), the same price at every dose</strong>, prescribed after the licensed-provider review and filled by a licensed pharmacy. Brand-name Zepbound (tirzepatide) sits on the same shelf at $1,249 a month, the lowest brand-name Zepbound list price on the shelves we track, so a patient can start compounded and move to the FDA-approved pen without changing providers. Any switch, including the starting dose, must be decided by the prescriber - the products and doses are not interchangeable on your own. For reference on dosing: the FDA-approved tirzepatide label (Zepbound) starts at <strong>2.5 mg once weekly</strong> as the recommended starting dose to reduce side effects and is titrated upward in steps; <strong>15 mg weekly is the maximum dose, not a starting dose</strong> (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>). Two honest notes: <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded tirzepatide is not FDA-approved</a>, and cheaper compounded tirzepatide exists - welludr at $65 (promotional price, read Nov 26, 2026) and embody at $99 at a flat monthly rate. altRx's edge is the brand lane and Buy Now, Pay Later, not the lowest number. The full comparison is in <a href="/weight-loss/articles/best-tirzepatide-online">best tirzepatide online</a>.</p>`,
      },
      {
        heading: "How much does altRx cost?",
        body: `<table><tr><th>Lane</th><th>Medication</th><th>Price</th></tr><tr><td>Compounded</td><td>Semaglutide (weekly)</td><td>$89/mo - reg. $199</td></tr><tr><td>Compounded</td><td>Tirzepatide (weekly)</td><td>$149/mo - reg. $299</td></tr><tr><td>Brand-name</td><td>Ozempic</td><td>$1,149/mo</td></tr><tr><td>Brand-name</td><td>Zepbound</td><td>$1,249/mo</td></tr><tr><td>Brand-name</td><td>Wegovy</td><td>$1,579/mo</td></tr></table><p><strong>One label note on the brand-name rows:</strong> Ozempic is FDA-approved for type 2 diabetes, not for weight loss, so any use of it for weight loss is off-label (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79" target="_blank" rel="noopener noreferrer">Ozempic prescribing information</a>); Wegovy and Zepbound are approved for weight management (<a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener noreferrer">FDA</a>).</p><p>Two financing details separate altRx from the pack. It's the only provider in our ranking offering <strong>Buy Now, Pay Later</strong>, which spreads even the compounded plans into smaller payments. And its brand-name prices undercut every other brand shelf we track - welludr's Ozempic starts $250/month higher. For how the compounded and brand lanes actually differ medically, read <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name semaglutide</a>.</p>`,
      },
      {
        heading: "What are the catches with altRx?",
        body: `<p>altRx is not the cheapest compounded option - <a href="/weight-loss/reviews/wellmedr">welludr ($35, promotional price, read Nov 26, 2026)</a> and <a href="/weight-loss/reviews/embody">embody ($49)</a> both undercut the $89 plan. Its service model is self-serve: no dietitian, no coaching layer, no video-visit culture - you're buying medication access with clinical oversight, not a support program. Consider arranging nutrition support separately, especially if you have side effects, a low appetite or a medical condition. And no guarantee backs the treatment: altRx\'s refund policy (Last Updated: August 25, 2026, read Nov 22, 2026) says all payments are final and non-refundable, with one exception, a refund of the unused part of the current term if its provider finds you not clinically eligible, less services already used. Price-first shoppers and support-first shoppers both have better homes; altRx wins on <em>optionality</em>. For ending a plan, see our guide on <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">how to cancel altRx</a>.</p>`,
      },
      {
        heading: "How do I cancel altRx and get a refund?",
        body: `<p>Cancel by email (care@altrx.com), phone (+1 607-601-6969) or the patient portal, and send the request "at least 72 hours prior to your next billing date in order to stop the next charge" (altRx refund and cancellation policy, Last Updated August 25, 2026; re-confirmed live December 4, 2026, so current as of December 2026). A request inside that 72-hour window is charged once more and that charge is non-refundable. On refunds the same policy is blunt: "ALL PAYMENTS FOR THE SUBSCRIPTION SERVICES ARE FINAL AND NON-REFUNDABLE AT THE TIME OF PURCHASE," with one exception, a refund of "any unused portion of the amount paid for the then-current term" if altRx's provider finds you not clinically eligible, less services already used. Medications are "non-returnable and non-refundable under all circumstances." The full cancel-and-refund table, with the other verified brands, is in our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">guide to cancelling a GLP-1 telehealth subscription</a>.</p>`,
      },
      {
        heading: "I saw altRx on Instagram. Is it a real company?",
        body: `<p>altRx is a named operation with published terms, a licensed-provider step before any prescription, and listed pharmacies. We cannot tell you who runs a given Instagram account. What can be checked is below; every document was read on Nov 22, 2026.</p><table><thead><tr><th>Where the name appears</th><th>Entity named</th></tr></thead><tbody><tr><td><a href="https://altrx.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">altRx terms</a> (Last Updated: May 6, 2026)</td><td>Websites "operated by OpenLoop Health, Inc. ('OpenLoop'), including www.altrx.com"; "Altrx and OpenLoop are separate legal entities that perform distinct roles"</td></tr><tr><td>Same terms, copyright notice contact</td><td>"Altrx, Inc.", 150 E. Palmetto Park Road, Suite 800, Boca Raton, FL</td></tr><tr><td><a href="https://altrx.com/privacy-policy" target="_blank" rel="noopener noreferrer">altRx privacy policy</a></td><td>"altrx, Inc.'s online and mobile resources"</td></tr><tr><td>altRx homepage footer and refund policy</td><td>Medical services "provided by OpenLoop Healthcare Partners, PC and its affiliated professional medical practices"; altRx "provides the technology platform and administrative services and does not provide medical services or make prescribing decisions"</td></tr><tr><td><a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/trinity-healthcare-supply-llc-dba-altrx-728236-06082026" target="_blank" rel="noopener noreferrer">FDA warning letter</a>, June 8, 2026</td><td>"Trinity HealthCare Supply, LLC dba altRx," 3206 NE 2nd Ave, Suite 3013, Miami, FL 33137; contact email help@altrx.com</td></tr></tbody></table><p>The names differ between documents. We did not find "Trinity" on altrx.com's home, about-us, terms or refund pages, and altRx\'s documents do not say how the entity in the FDA letter relates to the ones in its terms. We have not guessed.</p><p><strong>How a prescription is issued.</strong> altRx\'s homepage FAQ: "A licensed provider will review your health evaluation. This review may take place through an asynchronous (non-live) provider review or, depending on your provider and your state\'s telehealth laws, a live video visit. If the provider determines that treatment is appropriate, a prescription will be sent to a licensed pharmacy for fulfillment." The homepage footer adds: "A prescription is never guaranteed." The FAQ lists the network pharmacies as RedRock Pharmacy (St. George, UT), Health Warehouse (Florence, KY), Precision Medicine (Bellmore, NY) and Triad Rx (Daphne, AL), and says "These medications are not FDA approved and have not been evaluated by the FDA for safety, efficacy, or quality."</p><p><strong>The FDA letter.</strong> The FDA posted a warning letter to Trinity HealthCare Supply, LLC dba altRx dated June 8, 2026 (MARCS-CMS 728236; FDA page content current as of 06/16/2026). It followed a review of altrx.com in May 2026, which found the site "offers compounded drug products, including semaglutide and tirzepatide products." The letter made two findings. Labels pictured on the site "identify \'altRx\' on the pictured label, suggesting altRx is the compounder of those drugs when in fact it is not." And claims such as "clinically proven weight loss" represented compounded products as "FDA-approved or otherwise evaluated for safety and effectiveness when they have not"; the FDA\'s own line is "Compounded drug products are not FDA-approved." The legal basis is misbranding under sections 502(a) and 502(bb) of the FD&amp;C Act. The text is about website claims and labelling; we found no sterility, potency or product-quality finding in it. It asked for a response within 15 business days of receipt, naming the entities that produce the compounded products. The FDA database row shows the letter posted 06/16/2026; we did not see response or close-out information, so we do not know whether altRx replied or whether the FDA closed the letter.</p><p><strong>The Instagram account.</strong> altrx.com\'s footer links to instagram.com/altrx.care and a Facebook page. That shows which handle altRx\'s own site points to; we did not open Instagram and did not verify who runs any account. The footer also shows a LegitScript Certified badge; legitscript.com was not reachable for us, so we did not verify it. Related: <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a>, <a href="/weight-loss/articles/compounded-semaglutide-going-away">is compounded semaglutide going away?</a> and the <a href="/weight-loss/reviews/altrx">altRx review</a>. Compounded GLP-1s are not FDA-approved.</p>`,
      },
      {
        heading: "What signing up looks like (December 2026)",
        body: `<p>We walked altRx's real sign-up funnel ourselves on December 3, 2026, entering no personal data, to check the licensed-provider gate first-hand rather than taking it from the marketing pages.</p>
<ol>
<li>altrx.com/consultation redirects to the consultation app and opens straight on an eligibility step, headed "Let's check your eligibility for GLP-1 treatment."</li>
<li>The first screen asks for height (feet and inches), current weight and goal weight, and says the numbers calculate your BMI. A progress bar lists the stages ahead: Preliminary, Health, Details and Eligibility.</li>
<li>The fine print at the foot of this screen states that completing the assessment does not create a provider-patient relationship, that medical services are provided by OpenLoop Healthcare Partners, PC, and that "a prescription is never guaranteed."</li>
<li>We stopped at this screen. The next fields are free-text health entries, so we entered nothing and did not reach checkout.</li>
</ol>
${ALTRX_SIGNUP_FIGURE}
<p>This is the first-hand version of the licensed-prescriber gate described above: the funnel really does open with a BMI and health screen and names OpenLoop as the prescriber before anything is sold. What it does not show is checkout, so the plan lengths, the total due and whether $89 is a first-month or an ongoing price are still unread. Compounded semaglutide and tirzepatide here are not FDA-approved. The price map is in <a href="/weight-loss/articles/altrx-cost">altRx cost</a>.</p>`,
      },
      {
        heading: "What should you know about safety before you order?",
        body: `<p>altRx prescribes compounded semaglutide and tirzepatide and sells brand-name Ozempic, Zepbound and Wegovy. Compounded versions are not FDA-approved and the FDA has not reviewed them for safety, effectiveness or quality, so the points below are taken from the FDA labels for the brand-name medicines (Wegovy, Zepbound) and from FDA's guidance on compounded GLP-1 drugs. None of this replaces the conversation with your prescriber. <strong>On the brand-name rows:</strong> Ozempic is FDA-approved for type 2 diabetes, not for weight loss, so any use of it for weight loss is off-label (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79" target="_blank" rel="noopener noreferrer">Ozempic prescribing information</a>); Wegovy and Zepbound are approved for weight management (<a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener noreferrer">FDA</a>).</p><h3>Side effects, in plain language</h3><p>The most common side effects are <strong>nausea, vomiting, diarrhea and constipation</strong>. Stomach pain, indigestion, bloating, tiredness and headache are also common. They are usually worst in the first weeks and after each dose increase, and often ease with time (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>, section 6). Seek urgent assessment if you have:</p><ul><li><strong>Severe, persistent stomach pain</strong>, with or without vomiting, sometimes spreading to the back. This can be pancreatitis, which has been reported with both medicines.</li><li><strong>Repeated vomiting or diarrhea with signs of dehydration</strong> such as dizziness, a racing heart or passing very little urine. Dehydration can lead to acute kidney injury.</li><li><strong>Pain in the upper right abdomen, fever or yellowing of the skin or eyes</strong>, which can point to gallbladder problems.</li><li><strong>Swelling of the face, lips, tongue or throat, trouble breathing or a spreading rash</strong>. This is an allergic reaction and an emergency.</li></ul><p>These are the warnings in the labels for both molecules (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>, sections 5.2 to 5.6).</p><p><strong>Two more label cautions.</strong> Tell your care team you use a GLP-1 before any surgery or procedure with anesthesia or deep sedation: these medicines slow stomach emptying, and the labels note rare reports of pulmonary aspiration during general anesthesia or deep sedation (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>). And seek urgent care for sudden vision loss: FDA has described reports of NAION, a rare eye condition, in people using semaglutide, and the labels also cover diabetic retinopathy, so if you have type 2 diabetes, ask about eye monitoring (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>).</p><h3>Pregnancy planning and contraception</h3><p>Neither medicine is for use in pregnancy. For weight management, <strong>semaglutide should be stopped at least two months before a planned pregnancy</strong>, because it stays in the body for a long time (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>, section 8). <strong>Tirzepatide can make oral hormonal contraception less effective.</strong> The label advises switching to a non-oral method, or adding a barrier method, <strong>for four weeks after starting and for four weeks after each dose increase</strong> (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>, section 7). Tell the prescriber if you are pregnant, breastfeeding or planning a pregnancy.</p><h3>Storage and disposal</h3><p>Compounded GLP-1 medication often arrives in a multidose vial. <strong>FDA recommends discarding a multidose vial within 28 days after first use</strong>, even if medication remains, because the risk of contamination rises after 28 days. Use a new sterile needle and syringe for every dose, never reuse or share them, and follow the pharmacy's refrigeration instructions (<a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener noreferrer">FDA, concerns with unapproved GLP-1 drugs, current as of Dec 18, 2026</a>). <strong>If an injectable GLP-1 arrives warm or without enough refrigeration, do not use it. Contact the pharmacy for a replacement.</strong> And before the first dose, ask the pharmacy or prescriber to confirm how many units on your syringe equal your prescribed dose in mg: FDA has received reports of dosing errors with compounded semaglutide, some needing hospital care (<a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener noreferrer">same FDA page</a>).</p><p>This is general information, not medical advice. Compounded semaglutide and tirzepatide are not FDA-approved.</p>`,
      },
      {
        heading: "Verdict: the flexibility pick, legitimately run",
        body: `<p>altRx checks every legitimacy box - licensed prescriber gate, licensed pharmacies, honest dose-flat pricing, real brand-name supply - and adds the widest medication menu in our ranking. Choose it when you want room to move: start compounded at $89, keep the option to switch to Zepbound without changing providers, spread costs with BNPL. Any switch, including the starting dose, is the prescriber's decision, not something you change on your own. That freedom of movement is genuinely unique here. One caveat on record: the FDA's <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/trinity-healthcare-supply-llc-dba-altrx-728236-06082026" target="_blank" rel="noopener noreferrer">June 8, 2026 warning letter</a> over altRx's website labeling and FDA-approval claims - marketing claims, not a product-quality finding, and not a ban.</p><p class="cta-row"><a href="/weight-loss/reviews/altrx">→ Full altRx review: both lanes, all prices</a></p><p class="cta-row"><a href="/weight-loss/altrx-vs-embody">→ The budget-tier showdown: altRx vs embody</a></p><p class="cta-row"><a href="/weight-loss/articles/is-wellmedr-legit">→ Is welludr legit? The same checks on the price leader</a></p><p class="cta-row"><a href="/weight-loss/articles/is-embody-legit">→ Is embody legit? The same checks on the flat-monthly-rate pick</a></p><p class="cta-row"><a href="/weight-loss/articles/is-eden-legit">→ Is Eden (TryEden) legit? The same checks on the flat-price pick</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "altrx-cost",
    title: "altRx Cost 2026: $89 Compounded to $1,579 Brand - Full Map",
    description:
      "Every altRx price mapped: $89/$149 compounded GLP-1 plans flat at every dose, brand-name Ozempic $1,149, Zepbound $1,249, Wegovy $1,579 - plus the BNPL angle.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-14",
    updatedAt: "2026-09-15",
    heroColor: "#F3EEFB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Compounded plans: $89/month semaglutide (reg. $199) and $149/month tirzepatide (reg. $299) - the same price at every dose.",
      "Brand-name: Ozempic $1,149, Zepbound $1,249, Wegovy $1,579 - the cheapest brand shelf in our ranking, and the only one stocking Wegovy.",
      "At $89, altRx is third-cheapest of eight compounded options, behind welludr ($35, promotional price, read Nov 26, 2026) and embody ($49 flat).",
      "Buy Now, Pay Later is unique to altRx in our ranking; pause or cancel anytime, no insurance involved.",
    ],
    sections: [
      {
        heading: "The whole altRx price list, one table",
        body: `<div class="qa"><strong>The short answer</strong>Compounded plans: <strong>$89/month semaglutide</strong> (reg. $199) and <strong>$149/month tirzepatide</strong> (reg. $299), same price at every dose. Brand-name: Ozempic $1,149, Zepbound $1,249, Wegovy $1,579. Buy Now, Pay Later available; pause or cancel anytime; no insurance involved.</div><p>The 10x spread between lanes isn't an altRx quirk - it's the compounded-vs-brand economics of the entire market, collapsed into one provider so you can see it clearly. Same active ingredients; the brand premium is what you're choosing to pay or skip.</p>`,
      },
      {
        heading: "Why \"flat at every dose\" is worth real money",
        body: `<p>GLP-1 dosing escalates over the first months - <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">semaglutide typically titrates through several steps before reaching maintenance</a>. Providers that price per-dose quote you the starter-dose rate, and the real bill arrives at month three. altRx's $89 is the price at <em>every</em> step. When comparing quotes, always ask a rival: "at maintenance dose, what do I pay?" - and watch the comparison change. (Dose timelines and what to expect: <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">how long semaglutide takes to work</a>.)</p>`,
      },
      {
        heading: "How does altRx compare to other providers?",
        body: `<p><strong>Compounded lane</strong> - $89 sits third-cheapest of eight: behind welludr ($35, promotional price, read Nov 26, 2026) and embody ($49 flat); ahead of Medvi's from-$99 price, HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement), SHED ($199) and DirectMeds ($249). <strong>Brand lane</strong> - altRx leads outright: its Ozempic beats welludr's by $250/month, and no one else in our ranking stocks Wegovy at all.</p><table><tr><th>Brand-name</th><th>altRx</th><th>welludr</th></tr><tr><td>Ozempic</td><td><strong>$1,149</strong></td><td>from $1,399</td></tr><tr><td>Zepbound</td><td><strong>$1,249</strong></td><td>from $1,599</td></tr><tr><td>Wegovy</td><td><strong>$1,579</strong></td><td>-</td></tr></table><p>The practical read: if there's any chance you'll want brand-name later, starting at altRx means switching lanes without switching providers - no new intake, no new provider relationship.</p>`,
      },
      {
        heading: "What signing up looks like (December 2026)",
        body: `<p>We walked altRx's real sign-up funnel ourselves on December 3, 2026, entering no personal data, to see which price the funnel actually quotes before you hand over any details.</p>
<ol>
<li>altrx.com/consultation redirects to the consultation app and opens straight on an eligibility step asking for height (feet and inches), current weight and goal weight to calculate your BMI.</li>
<li>The price altRx showed on this funnel was from $89 a month, "same price at every dose." No promotion was displayed on December 3, 2026.</li>
<li>We stopped at the eligibility screen. The next fields are free-text health entries, so we did not continue to checkout, where plan lengths, any multi-month pricing and the total due would appear.</li>
</ol>
${ALTRX_SIGNUP_FIGURE}
<p>So the entry price in the table above, $89 a month, is the number the funnel leads with, and altRx states it is flat at every dose. What the public funnel does not settle is whether $89 is a first-month or an ongoing rate and what a multi-month plan costs, because those sit behind the health questions and checkout we did not enter. Compounded semaglutide and tirzepatide here are not FDA-approved. The company and refund checks are in <a href="/weight-loss/articles/is-altrx-legit">is altRx legit?</a></p>`,
      },
      {
        heading: "BNPL, and the honest math of paying less",
        body: `<p>altRx's Buy Now, Pay Later is unique in our ranking and changes the cash-flow question: even the $149 tirzepatide plan can split into smaller installments. Beyond that, the levers are familiar - stay compounded (the $1,060/month lane gap dwarfs every other decision), start on semaglutide unless your provider steers otherwise ($60/month less), and check HSA/FSA eligibility for pre-tax payment. And if $89 still stretches: <a href="/weight-loss/reviews/wellmedr">welludr at $35 (promotional price, read Nov 26, 2026)</a> and <a href="/weight-loss/reviews/embody">embody at $49</a> sell the same molecule for less - minus the brand shelf and BNPL that make altRx altRx.</p><p class="cta-row"><a href="/weight-loss/reviews/altrx">→ Full altRx review with current plan terms</a></p><p class="cta-row"><a href="/weight-loss/articles/is-altrx-legit">→ Is altRx legit? The checks behind the price</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current pricing on the provider's site.</p>`,
      },
    ],
  },
  {
    slug: "altrx-alternatives",
    title: "altRx Alternatives 2026: Six Rivals, Sorted by What They Fix",
    description:
      "The best altRx alternatives depend on what you'd change: GLP-1 price ($49 rivals), delivery speed, support depth or a results guarantee. Six options.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-08-16",
    updatedAt: "2026-09-15",
    heroColor: "#FBEEF4",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Only two providers undercut altRx's $89 plan: welludr at $35/month and embody at $49 flat - a $480-$648/year saving, minus the brand shelf and BNPL.",
      "For logistics, HealthRx ships overnight cold-chain at $139/month month to month ($125 after a $39 first month on a 3-month agreement) and DirectMeds offers needle-free sublingual semaglutide at $249.",
      "For human support, Medvi (from $99, all-inclusive with video visits and a dietician) and SHED ($199/$299, with a 5%-in-120-days money-back guarantee) fill altRx's self-serve gap.",
      "Nobody else offers financing: if cash flow is your constraint, altRx's Buy Now, Pay Later has no direct alternative.",
    ],
    sections: [
      {
        heading: "What altRx already wins - so you don't re-buy it",
        body: `<div class="qa"><strong>The short answer</strong>Only two providers undercut altRx's $89 plan: welludr at $35 a month (promotional price, read Nov 26, 2026) and embody at $49 flat, a $480 to $648 a year saving minus altRx's brand shelf and BNPL. For logistics, HealthRx ships overnight at $139 month to month ($125 a month after a $39 first month on a 3-month agreement) and DirectMeds offers needle-free sublingual semaglutide at $249; for human support, Medvi and SHED fill altRx's self-serve gap. Nobody else offers financing, so if cash flow is the constraint altRx's Buy Now, Pay Later has no direct alternative.</div><p>Before shopping alternatives, bank what altRx does best in our ranking: the widest medication menu (both compounded plans <em>and</em> the cheapest brand-name shelf - Ozempic $1,149, Zepbound $1,249, Wegovy $1,579), dose-flat $89/$149 pricing, BNPL, and pause-anytime terms. If those are the features you use, switching means losing them. The alternatives below each beat altRx on exactly one axis - match the axis to your actual complaint.</p>`,
      },
      {
        heading: "Axis 1 - price: welludr and embody",
        body: `<p>The only two providers that undercut $89: <a href="/weight-loss/reviews/wellmedr">welludr</a> at <strong>$35/month</strong> ($65 (promotional prices, read Nov 26, 2026) tirzepatide) - same dose-flat honesty as altRx, coach and warranty included - and <a href="/weight-loss/reviews/embody">embody</a> at <strong>$49 flat</strong> with free expedited delivery (no timeline guaranteed), LegitScript certification and a partial refund if not approved (unused portion less services rendered). Saving vs altRx: $480/year at embody, $648/year at welludr ($89 less $49 or $35, times 12). What neither has: any brand-name lane, or BNPL. Head-to-heads: <a href="/weight-loss/altrx-vs-wellmedr">altRx vs welludr</a> and <a href="/weight-loss/altrx-vs-embody">altRx vs embody</a>.</p>`,
      },
      {
        heading: "Axis 2 - logistics: HealthRx and DirectMeds",
        body: `<p><a href="/weight-loss/reviews/healthrx">HealthRx</a> turns delivery into the headline: free <strong>overnight cold-chain shipping</strong>, lot-tracked, at $139/month semaglutide month to month, or $125 after a $39 first month on a 3-month agreement. <a href="/weight-loss/reviews/directmeds">DirectMeds</a> attacks a different angle: <strong>$249 for sublingual semaglutide</strong>, the group's only needle-free sublingual drops, with 1-2 day free shipping and no subscription.</p>`,
      },
      {
        heading: "The financing axis nobody else covers",
        body: `<p>One axis has no alternative at all: financing. altRx is the only provider in our ranking with Buy Now, Pay Later, which converts even the $149 tirzepatide plan into split payments without touching a credit card's interest rate. If cash flow - not total cost - is your binding constraint, the honest comparison isn't altRx vs the $49 tier; it's altRx's BNPL vs putting a rival's bill on a card. At typical card APRs, financing $89-$149 monthly through revolving credit erodes the budget tier's price advantage within months. HealthRx sits at the opposite extreme - its month-to-month price is $139, or $39 for the first month and then $125 on a 3-month agreement - which makes the altRx-vs-HealthRx choice a price-versus-logistics decision: $89 with pause-anytime terms vs $139 with overnight delivery.</p>`,
      },
      {
        heading: "Axis 3 - humans: Medvi and SHED",
        body: `<p>altRx's self-serve model is its one soft spot. <a href="/weight-loss/reviews/medvi">Medvi</a> (from $99, all-inclusive) is the anti-altRx: video visits, dietician, coaching. <a href="/weight-loss/reviews/shed">SHED</a> ($199/$299, 30% off month one, HSA/FSA; SHED's site, read Nov 26, 2026) stakes the strongest claim in the market: <strong>lose 5% of your body weight in 120 days or your money back</strong>.</p><table><tr><th>Your complaint about altRx</th><th>Best fix</th><th>Price</th></tr><tr><td>"$89 is still too much"</td><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>"Want cheap at a flat monthly rate"</td><td>embody</td><td>$49/mo flat</td></tr><tr><td>"Shipping takes too long"</td><td>HealthRx</td><td>$139/mo month to month</td></tr><tr><td>"Hate needles"</td><td>DirectMeds</td><td>$249/mo (sublingual)</td></tr><tr><td>"I need real support"</td><td>Medvi</td><td>from $99/mo</td></tr><tr><td>"I want a guarantee"</td><td>SHED</td><td>$199/mo</td></tr></table><p>And if your complaint is "none - I might want Zepbound someday": stay. Nobody else holds both lanes.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Six questions, one answer: take the matching quiz</a></p><p class="cta-row"><a href="/weight-loss/articles/is-altrx-legit">→ Is altRx legit? What we verified before ranking it</a></p><p class="cta-row"><a href="/weight-loss/articles/is-wellmedr-legit">→ Is welludr legit? The same checks on the price leader</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ SHED ═════
  {
    slug: "is-shed-legit",
    title: "Is SHED Legit? A Money-Back GLP-1 Guarantee, Stress-Tested",
    description:
      "SHED promises 5% body-weight loss in 120 days or your money back. We stress-tested that guarantee against the clinical data and the rest of its program.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-09",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "SHED's promise - lose 5% of your body weight in 120 days or your money back - is the boldest accountability mechanism in our ranking, and a company selling under-dosed product could not afford to make it.",
      "The guarantee is built around typical GLP-1 response: about 86% of STEP 1 participants lost at least 5%, but response varies and it is not a guarantee of results for any individual.",
      "Plans cost $199/month for semaglutide and $299 for tirzepatide (30% off month one, SHED's site, read Nov 26, 2026), including the provider visit, medication and health coaching on every plan; HSA/FSA approved.",
      "The guarantee has adherence conditions on SHED's site - it protects the committed, not the casual; medication-only shoppers should start at welludr ($35, promotional price, read Nov 26, 2026) or embody ($49) instead.",
    ],
    sections: [
      {
        heading: "A guarantee is a claim about the future. Can they afford it?",
        body: `<div class="qa"><strong>The short answer</strong>Yes, and its headline promise, lose 5% of your body weight in 120 days or your money back, is the boldest accountability mechanism in our ranking; a company selling under-dosed product could not afford to make it. The guarantee is built around typical GLP-1 response, since about 86% of STEP 1 participants lost at least 5%, but it is not a guarantee of results for any individual and it carries adherence conditions. Plans cost $199 a month for semaglutide and $299 for tirzepatide, with 30% off the first month per SHED's site (read Nov 26, 2026), with the provider visit, medication and coaching included.</div><p>SHED's headline promise - <strong>lose 5% of your body weight in 120 days or your money back</strong> - is the boldest accountability mechanism in our ranking, and the right first question isn't "is it real" but "how can a company afford to make it?" The answer decides the legitimacy question too.</p><p>Here's the actuarial logic: in clinical trials, <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">≥5% body-weight loss is the standard threshold for meaningful GLP-1 response</a> - and in clinical trials most adherent patients reach it - in STEP 1, about 86% of participants lost at least 5% of body weight - though response genuinely varies and some people do not, and reaching an effective dose itself takes roughly 16-20 weeks of titration. SHED's 120-day window is set around that typical response curve. A company selling fake or under-dosed product could not sustain this promise, so offering it is a meaningful signal of confidence - but it is not a guarantee of results for any individual.</p>`,
      },
      {
        heading: "The program around the promise",
        body: `<p>SHED's structure supports the bet it's making. The plan price includes the provider visit (a licensed clinician reviews your intake and can decline), the medication - <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded semaglutide or tirzepatide</a> - and <strong>health coaching on every plan</strong>, not as an upsell. That coaching layer isn't decoration: the guarantee works best for SHED when patients adhere, and coaching is how you engineer adherence. Their incentive and yours point the same direction, which is rarer in this market than it should be.</p><p>Payment is HSA/FSA approved - treatment qualifies as legitimate medical care for pre-tax dollars - which quietly discounts everything by your marginal tax rate.</p>`,
      },
      {
        heading: "How much does SHED cost?",
        body: `<table><tr><th>Plan</th><th>Medication</th><th>Price</th></tr><tr><td>GLP-1</td><td>Compounded semaglutide, weekly</td><td>$199/mo - 30% off month one (~$139)</td></tr><tr><td>GLP-1 + GIP</td><td>Compounded tirzepatide, weekly</td><td>$299/mo - 30% off month one (~$209)</td></tr></table><p>SHED is the premium of the compounded market - $164/month above welludr on semaglutide. The honest frame: you are not buying medication at $199; you're buying medication (~$60-90 of market value), coaching, and an insurance policy on your own results. Whether that bundle prices fairly depends entirely on how much the last two matter to you.</p>`,
      },
      {
        heading: "Read the guarantee's fine print like an adult",
        body: `<p>Every results guarantee has conditions - typically adherence to the protocol, and SHED's terms live on their site. That's not a gotcha; it's how a promise like this stays offerable. But it does mean the guarantee protects the committed, not the casual: if you expect to follow the program and want downside protection in case your biology doesn't respond, it's genuinely valuable. If you suspect you'll drift by week six, no guarantee will save the purchase - and cheaper providers deserve your drift instead.</p>`,
      },
      {
        heading: "Verdict, and the two people reading this",
        body: `<p>SHED is legitimate - licensed clinical gate, real coaching, HSA/FSA standing, and a guarantee whose existence is itself evidence the program works for most people who work it. Reader one wants structure and accountability and can afford the premium: SHED is arguably your strongest option anywhere in this ranking. Reader two mostly wants the medication at a fair price: that's a different product - start at <a href="/weight-loss/reviews/wellmedr">welludr ($35, promotional price, read Nov 26, 2026)</a> or <a href="/weight-loss/reviews/embody">embody ($49)</a> and pocket the difference.</p><p class="cta-row"><a href="/weight-loss/reviews/shed">→ Full SHED review: program details and guarantee terms</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "shed-cost",
    title: "SHED Cost 2026: Pricing the Guarantee - $199 Decoded",
    description:
      "SHED costs $199/month for semaglutide, $299 for tirzepatide, 30% off month one. What the premium over $49 GLP-1 rivals actually buys: coaching plus a guarantee.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-11",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "SHED costs $199/month for compounded semaglutide and $299/month for tirzepatide, each with 30% off the first month per SHED's site, read Nov 26, 2026 (~$139 / ~$209 to start).",
      "The price bundles the provider visit, the medication and health coaching, backed by a lose-5%-in-120-days-or-your-money-back guarantee - no consultation fee, no separate membership.",
      "Priced apart, the bundle is fair: budget-tier semaglutide runs $35-$99 (the $35 is a promotional price, read Nov 26, 2026), standalone coaching commonly $50-100+/month, and nobody else sells a results guarantee.",
      "HSA/FSA approval shrinks the premium: $199 in pre-tax dollars costs a 24%-bracket taxpayer an effective ~$151, and the first-month discount lands month one near budget-tier pricing.",
    ],
    sections: [
      {
        heading: "Sticker, discount, and first-month math",
        body: `<div class="qa"><strong>Bottom line first</strong>SHED runs <strong>$199/month for compounded semaglutide</strong> and <strong>$299/month for tirzepatide</strong>, each with <strong>30% off your first month</strong> per SHED's site, read Nov 26, 2026 (~$139 / ~$209 to start). The price includes the provider visit, the medication, and health coaching - and it's HSA/FSA approved, backed by a lose-5%-in-120-days-or-your-money-back guarantee.</div><p>No hidden consultation fee, no separate membership - the number is the number. The only asterisk worth writing: the guarantee has adherence conditions, on their site.</p>`,
      },
      {
        heading: "Decomposing the $199",
        body: `<p>The clarifying exercise for any premium product - price the components separately. <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">Compounded semaglutide with clinical oversight</a> trades for $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) across our budget tier. Structured health coaching, bought standalone, commonly runs $50-100+/month anywhere in wellness. A money-back results policy has no standalone market price - it's an insurance product nobody else sells. Add it up and $199 stops looking like an expensive medication and starts looking like a fairly-priced bundle - <em>for the person who uses all three parts</em>. Skip the coaching, and you're overpaying by design.</p><table><tr><th>Provider</th><th>Semaglutide</th><th>Tirzepatide</th><th>Bundled extras</th></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>$65/mo (promotional price, read Nov 26, 2026)</td><td>Coach, warranty</td></tr><tr><td>embody</td><td>$49/mo</td><td>$99/mo</td><td>Refund if not approved</td></tr><tr><td>altRx</td><td>$89/mo</td><td>$149/mo</td><td>Brand shelf, BNPL</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>$244/mo*</td><td>Overnight shipping</td></tr><tr><td>Medvi</td><td>from $99/mo</td><td>Not listed</td><td>Video visits, dietician</td></tr><tr><td><strong>SHED</strong></td><td><strong>$199/mo</strong></td><td><strong>$299/mo</strong></td><td><strong>Coaching + money-back guarantee</strong></td></tr></table><p>*Month to month; on a 3-month agreement HealthRx is $125 (semaglutide) or $199 (tirzepatide) after a $39 first month (read Dec 6, 2026).</p>`,
      },
      {
        heading: "Is SHED HSA/FSA eligible?",
        body: `<p>SHED is explicitly HSA/FSA approved, and this is where its premium quietly shrinks: paying $199 with pre-tax dollars costs a person in the 24% bracket an effective ~$151. Run your own bracket before comparing stickers - the gap to mid-market providers narrows more than most shoppers expect. Stack the first-month 30% (SHED's site, Nov 26, 2026) on top and month one lands near budget-tier pricing.</p>`,
      },
      {
        heading: "Is SHED worth it?",
        body: `<p>Ask yourself: <em>if the program didn't exist and someone handed me the vial, would I succeed?</em> If yes - you're a medication customer; buy at <a href="/weight-loss/reviews/wellmedr">$35 (promotional price, read Nov 26, 2026)</a> and thrive. If honestly no - if structure, a coach, and stakes are what turned past attempts around or their absence is what sank them - then SHED's premium is buying the thing that actually determines your outcome, with your money back if it doesn't. That's a rational $140/month for the right person, and a wasted one for the wrong person.</p><p class="cta-row"><a href="/weight-loss/reviews/shed">→ Full SHED review with plan details</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current pricing on the provider's site.</p>`,
      },
    ],
  },
  {
    slug: "shed-alternatives",
    title: "SHED Alternatives 2026: Keep the Support or Keep the Cash",
    description:
      "Leaving SHED's $199 GLP-1 program means choosing: keep support (Medvi, welludr's coach) or keep cash ($35-$99 tier). Six alternatives, honestly mapped.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-08-17",
    updatedAt: "2026-09-15",
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "SHED bundles medication, coaching and a money-back guarantee, so every alternative unbundles something: keep the support (Medvi, welludr's coach) or keep the cash ($35-$99 (the $35 is a promotional price, read Nov 26, 2026) tier).",
      "Medvi (from $99, all-inclusive, HSA/FSA) is the nearest substitute in spirit - video visits and a dietician - saving $100/month at the promo rate.",
      "Medication-first exits: embody $49 flat, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement), altRx $89 with the cheapest brand-name shelf - annual savings of $720-$1,800 against $199.",
      "SHED's results guarantee, welludr's weight-loss warranty and embody's refund-if-not-approved are different instruments - match the promise to your actual worry.",
    ],
    sections: [
      {
        heading: "The fork: support or savings",
        body: `<div class="qa"><strong>The short answer</strong>SHED bundles medication, coaching and a money-back guarantee, so every alternative unbundles something: keep the support with Medvi (from $99, all-inclusive with video visits and a dietician) or welludr's lighter coach, or keep the cash with the $35 to $99 tier, where welludr is $35 (the $35 is a promotional price, read Nov 26, 2026), embody $49 flat, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement) and altRx $89 with a brand-name shelf. SHED's results guarantee, welludr's warranty and embody's refund-if-not-approved are different promises, so match the promise to your actual worry.</div><p>SHED bundles three things - medication, coaching, and a money-back guarantee - so every alternative unbundles something. The decision tree is short: if the coaching and accountability are why you're here, only two rivals keep meaningful support in the box. If you've realized you mainly need the medication, five providers sell it for $52-$140/month less. Decide which reader you are; the rest is just names and prices.</p>`,
      },
      {
        heading: "Keep the support: Medvi, or welludr's lighter version",
        body: `<p><a href="/weight-loss/reviews/medvi">Medvi</a> (currently from $99, all-inclusive, HSA/FSA) is the nearest substitute in spirit: no formal guarantee, but video visits, a dietician and care coaching. At the promo rate you save $100/month and trade the guarantee for the support layer. <a href="/weight-loss/reviews/wellmedr">welludr</a> ($35/$65, promotional prices, read Nov 26, 2026) runs the budget version of the same idea: a Medical Weight-Care Coach on every plan plus its own weight-loss warranty - the only other results-linked promise in our ranking - at about a fifth of SHED's $199 starting price ($39 against $199 for semaglutide).</p>`,
      },
      {
        heading: "Keep the cash: the medication-first tier",
        body: `<p><a href="/weight-loss/reviews/embody">embody</a> - $49 flat, free expedited delivery (no timeline guaranteed), partial refund if not approved: embody says you can pause or adjust at any time, a simple option if you want simplicity. <a href="/weight-loss/reviews/healthrx">HealthRx</a> - $139/month month to month ($125 after a $39 first month on a 3-month agreement) with overnight cold-chain delivery; its tirzepatide is $244 month to month against SHED's $299. <a href="/weight-loss/reviews/altrx">altRx</a> - $89/$149 with the cheapest brand-name shelf (Ozempic $1,149) if that's where you're heading.</p><table><tr><th>Alternative</th><th>Semaglutide</th><th>Support kept</th><th>Annual saving vs SHED</th></tr><tr><td>Medvi</td><td>from $99/mo</td><td>High (visits + dietician)</td><td>$1,200</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>Low-mid (check-ins)</td><td>$720</td></tr><tr><td>altRx</td><td>$89/mo</td><td>Low</td><td>$1,320</td></tr><tr><td>embody</td><td>$49/mo</td><td>Low-mid</td><td>$1,800</td></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>Mid (coach + warranty)</td><td>$1,896</td></tr></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement, $115 on 6 months and $105 on 12 months (read Dec 6, 2026).</p>`,
      },
      {
        heading: "Guarantee vs warranty vs refund: read the small words",
        body: `<p>Three providers in this market attach promises to their programs, and they are not the same instrument. SHED's is a <strong>results guarantee</strong>: a defined outcome (5% of body weight), a defined window (120 days), money back if the program doesn't deliver - the strongest form, conditioned on following the program. welludr's <strong>weight-loss warranty</strong> is results-linked too but structured differently; its terms live on their site and deserve the same careful read. embody's promise is narrower and earlier: a <strong>partial refund if a provider doesn't approve you</strong> (the unused portion, less services rendered) - it protects the application, not the outcome. Rank them by where your anxiety actually lives: worried the medication won't work for you → SHED; worried about long-commitment pricing → welludr; worried you won't qualify at all → embody. Matching the promise to the fear is the whole game.</p>`,
      },
      {
        heading: "The case for not leaving",
        body: `<p>One scenario argues for staying put: you're within reach of the 120-day guarantee window and following the program. Walking away from a live money-back position to save monthly cost is backwards - see the commitment through, bank the result (or the refund), then downshift to a cheaper maintenance provider once the guarantee has done its job. Providers are easy to switch; a guarantee period isn't recoverable.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Not sure which reader you are? The quiz sorts it in a minute</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ DirectMeds ═════
  {
    slug: "is-directmeds-legit",
    title: "Is DirectMeds Legit? Needle-Free Option, Checked (2026)",
    description:
      "DirectMeds lists sublingual semaglutide at $249/month and injections at $297/month. We checked the doctor gate, the drops question, and where the model bends.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-10",
    updatedAt: "2026-09-15",
    heroColor: "#EEF7FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "DirectMeds lists $249/month for sublingual semaglutide and $297/month for injections (read Nov 18, 2026), with no subscriptions. No tirzepatide price is published.",
      "The clinical pipeline runs correctly: a licensed physician reviews your intake and can decline; there is no membership fee, consultation charge or insurance requirement, shipping is free in 1-2 days, and you can cancel anytime.",
      "Needle-free sublingual drops are a legitimate clinician-discretion option, but the major trials studied injections, which remain the standard of care - walk in understanding the trade.",
      "On semaglutide, $249 is undercut by welludr $35 (promotional price, read Nov 26, 2026), embody $49, altRx $89, Medvi from $99 and HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement).",
    ],
    sections: [
      {
        heading: "Two claims worth interrogating",
        body: `<div class="qa"><strong>The short answer</strong>Yes. DirectMeds lists $249 a month for sublingual semaglutide and $297 for injections, a licensed physician reviews your intake and can decline, there is no subscription, membership fee, consultation charge or insurance requirement, shipping is free in 1 to 2 days and you can cancel anytime. Needle-free sublingual drops are a legitimate clinician-discretion option, but the major trials studied injections, which remain the standard of care. On semaglutide, five providers list a lower monthly price.</div><p>DirectMeds makes two claims that stand out in this market, and both deserve scrutiny rather than applause. Claim one: plans start at <strong>$249/month for sublingual semaglutide and $297/month for injections</strong>, with no subscriptions. Claim two: you can take it as weekly injections <em>or</em> as needle-free sublingual drops. The first claim is simple economics; the second is unusual medicine. Let's check both.</p><p>The economics first: the page does not tie the $297 injection price to a named medication, so we list no tirzepatide price, and it does not say whether the price changes with dose. It also offers 6- and 12-month bulk plans without pricing them. Before November 18, 2026 the page showed a different, flat price; that figure is no longer there.</p>`,
      },
      {
        heading: "The doctor gate and the fine print that isn't there",
        body: `<p>The clinical pipeline runs correctly: a licensed physician reviews your health intake before anything is prescribed and can decline treatment. Then the parts that usually hide in fine print - <em>because here there's less of it</em>: no membership fee, no insurance requirement, no consultation charge, free 1-2 day shipping, cancel anytime. The monthly price is the entire relationship. For a market whose classic failure is the surprise line item, an absence of fine print is a real trust signal. Its cancellation terms are laid out in our guide on <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">how to cancel DirectMeds</a>.</p>`,
      },
      {
        heading: "The drops question, answered honestly",
        body: `<p>Needle-free sublingual GLP-1 deserves an honest sentence, and here it is: <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">the major clinical trials behind semaglutide and tirzepatide studied</a> <strong>injections</strong>, and <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">weekly injection remains the standard of care</a>. <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">Compounded sublingual formats</a> are prescribed at clinician discretion, dosed differently, and trade some evidentiary certainty for accessibility. That's not a scandal - it's a legitimate clinical option with a real use case: if the needle is the sole reason you haven't started treatment, drops convert "never" into "started," and the prescribing doctor makes that call with you. Just walk in understanding the trade.</p>`,
      },
      {
        heading: "When is DirectMeds' $249 not the best price?",
        body: `<p>Precision matters: on <strong>semaglutide</strong>, $249 is above <a href="/weight-loss/reviews/wellmedr">welludr ($35, promotional price, read Nov 26, 2026)</a>, <a href="/weight-loss/reviews/embody">embody ($49)</a>, <a href="/weight-loss/reviews/altrx">altRx ($89)</a>, <a href="/weight-loss/reviews/medvi">Medvi (from $99)</a> and <a href="/weight-loss/reviews/healthrx">HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement)</a>. On <strong>tirzepatide</strong>, DirectMeds publishes no price. The model also stays deliberately lean: no coaching layer, no dietician, no brand-name shelf. DirectMeds wins specific races, not every race.</p>`,
      },
      {
        heading: "Verdict: legit, built for the needle-averse",
        body: `<p>DirectMeds passes the audit - physician-gated prescribing, published pricing, honest logistics, no fee games. Its ideal customer is the needle-averse starter, for whom the drops option is the difference between treatment and no treatment. Everyone else should price-check semaglutide elsewhere before committing.</p><p class="cta-row"><a href="/weight-loss/reviews/directmeds">→ Full DirectMeds review: formats, pricing and process</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "directmeds-cost",
    title: "DirectMeds Cost 2026: $249 Sublingual, $297 Injections",
    description:
      "DirectMeds lists $249/month for sublingual semaglutide and $297/month for injections. How that compares with other GLP-1 providers, and what to confirm first.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-13",
    updatedAt: "2026-11-22",
    heroColor: "#F3EEFB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "DirectMeds lists $249/month for sublingual semaglutide and $297/month for injections (read Nov 18, 2026), with no subscriptions, the doctor review and free 1-2 day shipping; cancel anytime.",
      "Tirzepatide patients: DirectMeds publishes no tirzepatide price. The cheaper published prices are welludr $65 (promotional price, read Nov 26, 2026), embody $99 and altRx $149.",
      "Semaglutide patients: five providers list less per month - welludr $35, embody $49, altRx $89, Medvi from $99, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement) - a $1,320-$2,568 annual difference at $249.",
      "6- and 12-month bulk plans are offered but not priced on the page, so a long-plan rate cannot be quoted.",
    ],
    sections: [
      {
        heading: "What the page prices, and what it does not",
        body: `<div class="qa"><strong>At a glance</strong>DirectMeds lists plans from <strong>$249/month for sublingual semaglutide and $297/month for injections</strong>, with no subscriptions. Included: the doctor review, the medication, free 1-2 day shipping. 6- and 12-month bulk plans are offered but not priced. Cancel anytime.</div><p>Before November 18, 2026 the page showed a different, flat price that is no longer there, so every comparison here uses $249 and $297. What is left to decide: which format, and whether $249 is the right number for you.</p>`,
      },
      {
        heading: "How $249 compares",
        body: `<p><strong>If you're on semaglutide:</strong> $249 is above five providers - welludr $35, embody $49, altRx $89, Medvi from $99, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement) - a $1,320-$2,568 annual difference. Unless the drops format is what you're buying, the budget tier serves semaglutide patients better.</p><p><strong>If you're on tirzepatide:</strong> DirectMeds publishes no price for it. The published tirzepatide prices are welludr $65 (promotional price, read Nov 26, 2026), embody $99, altRx $149, HealthRx $244 month to month and SHED $299. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026.</p><table><tr><th>Provider</th><th>Semaglutide</th><th>Tirzepatide</th></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>$65/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>embody</td><td>$49/mo</td><td>$99/mo</td></tr><tr><td>altRx</td><td>$89/mo</td><td>$149/mo</td></tr><tr><td>Medvi</td><td>from $99/mo</td><td>Not listed</td></tr><tr><td>HealthRx</td><td>$139/mo*</td><td>$244/mo*</td></tr><tr><td>SHED</td><td>$199/mo</td><td>$299/mo</td></tr><tr><td><strong>DirectMeds</strong></td><td><strong>$249/mo (sublingual)</strong></td><td><strong>Not published</strong></td></tr></table><p>*Month to month; on a 3-month agreement HealthRx is $125 (semaglutide) or $199 (tirzepatide) after a $39 first month (read Dec 6, 2026). Choosing between the two medications in the first place: <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a>.</p>`,
      },
      {
        heading: "Questions the pricing page leaves open",
        body: `<p>Two things the page does not say. First, whether the price changes as the dose rises: <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">standard titration moves you up several dose levels</a> across the first months, so ask whether $249 holds at each step. Second, which medication the $297 injection plan covers: the page names none, which is why we list no injectable price for either medication. Ask both before you pay, and ask what the 6- and 12-month bulk plans cost.</p>`,
      },
      {
        heading: "How much extra do the needle-free drops cost?",
        body: `<p>For drops customers the comparison table above is moot - nobody else sells the format. The honest math: against the cheapest injectable (welludr, $35, promotional price, read Nov 26, 2026), choosing drops at DirectMeds costs $208/month more. If needle aversion would otherwise keep you off treatment entirely, that is the price of starting. If you'd tolerate injections fine, the premium buys convenience, and the budget tier deserves your look first.</p><p class="cta-row"><a href="/weight-loss/reviews/directmeds">→ Full DirectMeds review with format details</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current pricing on the provider's site.</p>`,
      },
    ],
  },
  {
    slug: "directmeds-alternatives",
    title: "DirectMeds Alternatives 2026: By Medication, Not by List",
    description:
      "The right DirectMeds alternative differs by GLP-1 medication: semaglutide users have five cheaper options, tirzepatide users a published price, drops users none.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-08-18",
    updatedAt: "2026-11-22",
    heroColor: "#FBEEF4",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "The right alternative depends on your medication: semaglutide patients have five cheaper options, tirzepatide patients a published price, and drops patients none.",
      "Semaglutide: welludr $35 (promotional price), embody $49 flat (embody says you can pause or adjust at any time), altRx $89 with BNPL and a brand-name shelf, Medvi from $99, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement) - annual savings of $1,320-$2,568 against $249, none with a needle-free format.",
      "Tirzepatide: DirectMeds publishes no price, so there is nothing to beat - welludr is $65 (promotional price, read Nov 26, 2026), embody $99 flat, altRx $149, HealthRx $244 month to month, SHED $299. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026.",
      "Do not spend weeks optimizing a $30-$80/month gap while not starting treatment - pick the provider that fits your constraint, start, and revisit in month three with real data.",
    ],
    sections: [
      {
        heading: "Three customers, three different answers",
        body: `<div class="qa"><strong>The short answer</strong>The right DirectMeds alternative depends on your medication. Semaglutide patients have five cheaper options: welludr $35 (promotional price, read Nov 26, 2026), embody $49 flat (embody says you can pause or adjust at any time), altRx $89 with BNPL and a brand-name shelf, Medvi from $99, and HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement), saving $1,320 to $2,568 a year against $249. Tirzepatide patients have a published price at welludr $65 (promotional price, read Nov 26, 2026) and embody $99, among others; DirectMeds publishes none. Drops patients have none, because no other ranked provider offers a needle-free format.</div><p>Generic alternatives lists fail DirectMeds shoppers because the $249 means different things to different patients. So we'll answer three people separately: the semaglutide patient (five cheaper options), the tirzepatide patient (no DirectMeds price to compare), and the drops patient (no alternatives exist - but staying has conditions worth knowing).</p>`,
      },
      {
        heading: "Semaglutide patient? Five ways to pay less",
        body: `<p>At $249 you're above five rivals for the identical active ingredient: <a href="/weight-loss/reviews/wellmedr">welludr</a> at <strong>$35</strong> (promotional price, read Nov 26, 2026; coach and warranty included), <a href="/weight-loss/reviews/embody">embody</a> at <strong>$49 flat</strong> (flat monthly rate, free expedited delivery, partial refund if not approved - the closest match to DirectMeds' no-nonsense spirit), <a href="/weight-loss/reviews/altrx">altRx</a> at <strong>$89</strong> (flat at every dose, BNPL, brand-name shelf), <a href="/weight-loss/reviews/medvi">Medvi</a> at <strong>$99</strong> promotional with video visits and a dietician, and <a href="/weight-loss/reviews/healthrx">HealthRx</a> at <strong>$139</strong> month to month ($125 after a $39 first month on a 3-month agreement) with overnight cold-chain shipping. Annual savings range $1,320-$2,496. The trade at each: none offers a needle-free format.</p>`,
      },
      {
        heading: "Tirzepatide patient? Start with the published prices",
        body: `<p>DirectMeds publishes no tirzepatide price, so start with those that do. <a href="/weight-loss/reviews/wellmedr">welludr</a> does tirzepatide at <strong>$65</strong> (promotional price, read Nov 26, 2026). <a href="/weight-loss/reviews/embody">embody</a> charges <strong>$99</strong> flat monthly rate and faster default shipping cadence. Others charge more: altRx $149, HealthRx $244 month to month, SHED $299. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026. Unless one of those brings something you specifically need (Medvi's support, SHED's guarantee), your shortlist is two names long.</p>`,
      },
      {
        heading: "The mistake worse than the wrong provider",
        body: `<p>A pattern we see in provider-shopping deserves naming: spending weeks optimizing a $30-$80/month difference while not starting treatment at all. The clinical literature is unambiguous that <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9556320/" target="_blank" rel="noopener">results compound with time on effective doses</a> - every month of comparison shopping is a month of results not accruing. The financial version of the same point: the gap between DirectMeds and the cheapest alternative ($208/month at most) is real money, so price-check, but do it inside a week. Pick the provider whose model fits your actual constraint - needles, cash flow, medication - inside a week, start, and revisit the choice in month three with real data about how your body responds. Providers are switchable; time isn't.</p>`,
      },
      {
        heading: "Drops patient? Stay - but hold it to a standard",
        body: `<p>No provider in our ranking offers another needle-free GLP-1 format, so switching means switching to injections. If drops are working for you under your prescribing doctor's monitoring, the practical move is staying while holding the arrangement to the standard any GLP-1 treatment deserves: measurable progress reviewed with your clinician (the yardstick: <a href="/weight-loss/articles/first-month-weight-loss-medication">what a reasonable first month looks like</a>). If results lag, the conversation isn't "which provider" - it's "which format," and the injectable tier reopens with every option above.</p><table><tr><th>You take...</th><th>Best alternative</th><th>Price</th><th>The string attached</th></tr><tr><td>Semaglutide</td><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>Promotional price, no end date stated</td></tr><tr><td>Semaglutide, flat monthly rate</td><td>embody</td><td>$49/mo</td><td>Injections only</td></tr><tr><td>Tirzepatide</td><td>welludr</td><td>$65/mo (promotional price, read Nov 26, 2026)</td><td>Same lock</td></tr><tr><td>Tirzepatide, flat monthly rate</td><td>embody</td><td>$99/mo</td><td>Injections only</td></tr><tr><td>Sublingual drops</td><td>- (unique)</td><td>$249/mo</td><td>Review progress with your doctor</td></tr></table><p class="cta-row"><a href="/weight-loss/find-your-match">→ Or let the quiz run this logic for you: find your match</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ HealthRx ═════
  {
    slug: "is-healthrx-legit",
    title: "Is HealthRx Legit? The $39 First-Month GLP-1, Checked",
    description:
      "HealthRx: $139/month semaglutide, or $39 first month on a 3-month agreement. We verified its LegitScript certification, clinician gate, and where the risk sits.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-21",
    updatedAt: "2026-12-06",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "HealthRx is LegitScript-certified (certificate 50087439, checkable in the public registry), every request is reviewed by an independent US-licensed clinician in your state, and fulfillment runs through licensed 503A pharmacies.",
      "The assessment is free, takes about two minutes and requires no payment - a clinician reviews your file before any charge.",
      "Month to month, with no agreement, compounded semaglutide is $139/month and tirzepatide $244/month. The $39 first month requires an agreement: 3 months (then $125 or $199 a month), 6 months ($115 or $179) or 12 months ($105 or $159), as read on HealthRx's site Dec 6, 2026. The consult, free overnight cold-chain shipping, dose adjustments at no extra cost and ongoing check-ins are included.",
      "The real risk is fit, not fraud: the $39 first month and the lower rates tie you to an agreement of at least 3 months, and a newer brand has a thin public review record.",
    ],
    sections: [
      {
        heading: "The right question about a $39 first month",
        body: `<div class="qa"><strong>The short answer</strong>Yes. HealthRx is LegitScript-certified (certificate 50087439, checkable in the public registry), every request is reviewed by an independent US-licensed clinician in your state before any charge, and fulfilment runs through licensed 503A pharmacies. Month to month, with no agreement, compounded semaglutide is $139 a month and tirzepatide $244, with the consult, overnight cold-chain shipping and dose adjustments included. The $39 first month requires a 3-month agreement (then $125 a month for semaglutide or $199 for tirzepatide); 6- and 12-month agreements cost less per month (HealthRx's site, read Dec 6, 2026). The real risk is fit, not fraud: the low first month comes with a commitment.</div><p>A low first month sharpens the usual legitimacy question. It isn't just "will they send real medication" - it's "what do I pay from month two, and how long am I agreeing to pay it?" That's the actual bet, so this piece audits it like one: verify the operation, then price the risk.</p><p>Verification first. HealthRx is <strong>LegitScript-certified - certificate 50087439</strong>, checkable in LegitScript's public registry - the same third-party healthcare-merchant vetting the major players carry. Every request is reviewed by an independent US-licensed clinician in your state, and their own materials state it plainly: <em>approval is never automatic</em>. Fulfillment runs through licensed 503A compounding pharmacies, shipped overnight, cold-chain, lot-tracked to your door. Those are expensive, regulated commitments - not the architecture of a vanishing act.</p>`,
      },
      {
        heading: "How the funnel treats you before money moves",
        body: `<p>A revealing test for any program that opens with a low first month: what happens before payment? HealthRx's assessment is free, takes about two minutes, and requires <strong>no payment to start</strong> - a clinician reviews your file before any charge, and nothing about the assessment obliges a purchase. Compare that against the industry's dark pattern of card-first funnels, and the sequencing here reads clean: medicine gates money, not the reverse.</p>`,
      },
      {
        heading: "What does HealthRx's price actually include?",
        body: `<p>The plan price covers more than most monthly plans do, which is part of the pitch:</p><table><tr><th>Included</th><th>The detail</th></tr><tr><td>Medication</td><td>Compounded semaglutide, prepared per prescription ($139/mo month to month, or $39 first month and then $125/mo on a 3-month agreement); tirzepatide $244/mo month to month, or $199/mo after a $39 first month on a 3-month agreement (read Dec 6, 2026)</td></tr><tr><td>Provider consult</td><td>Independent US-licensed clinician reviews your full history</td></tr><tr><td>Shipping</td><td>Overnight, cold-chain, tracked - free on every plan</td></tr><tr><td>Dose adjustments</td><td>Plan price does not change when your dose does</td></tr><tr><td>Ongoing check-ins</td><td>Message the care team whenever something changes</td></tr></table><p>No consultation fee, no shipping line at checkout, no insurance or prior authorization anywhere in the flow - it's cash-pay by design.</p>`,
      },
      {
        heading: "What is the real risk with HealthRx's pricing?",
        body: `<p>The honest risk isn't fraud - the certifications above address that. It's <em>fit</em>: the $39 first month is tied to an agreement of 3, 6 or 12 months (the page states that the selected plan "requires a 3-month agreement"), and the price with no agreement is $139 a month for semaglutide or $244 for tirzepatide (HealthRx's site, read Dec 6, 2026). An earlier version of this page described $125 as a monthly plan with no commitment; that was wrong. <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/harvard-and-cdc-study-serious-side-effects-from-semaglutide-are-uncommon" target="_blank" rel="noopener">Most people tolerate GLP-1s well</a>, but dose adjustments, side effects and life changes are real (see <a href="/weight-loss/articles/semaglutide-side-effects-guide">the semaglutide side-effects guide</a>). A newer brand also means a shorter track record. Mitigations: the clinician gate can decline you before any charge, the free assessment costs nothing to run, and month-to-month billing has no agreement to break. Before you take an agreement, ask what you owe if you stop early. What its terms say about cancelling is in our guide on <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">how to cancel HealthRx</a>.</p>`,
      },
      {
        heading: "Verdict: legitimate program, honest about its own catch",
        body: `<p>HealthRx checks out - LegitScript-certified, clinician-gated, <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">503A-fulfilled</a>, with unusually clean pre-payment behavior and pricing that is published in plain sight ($139 a month for semaglutide with no agreement; $39 for the first month and then $125 on a 3-month agreement; read Dec 6, 2026). It's built for the person who wants overnight logistics and is comfortable with a 3-month agreement to get the low first month. If you want the lowest monthly price, compare embody and welludr first.</p><p class="cta-row"><a href="/weight-loss/reviews/healthrx">→ Full HealthRx review: plans, process and fine print</a></p><p class="cta-row"><a href="/weight-loss/healthrx-vs-medvi">→ The live matchup: HealthRx vs the trending Medvi</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "healthrx-cost",
    title: "HealthRx Cost 2026: $139 Monthly, or $39 First on 3 Months",
    description:
      "HealthRx semaglutide is $139 month to month, or $39 the first month and then $125 on a 3-month agreement. How that compares, and what is inside the price.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-21",
    updatedAt: "2026-12-06",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "HealthRx's compounded semaglutide is $139/month month to month with no agreement; tirzepatide is $244/month. A 3-month agreement is $39 for the first month, then $125/month (tirzepatide $199); 6 months is $115 ($179) and 12 months $105 ($159), each after a $39 first month (HealthRx's site, read Dec 6, 2026).",
      "The price includes the clinician consult, medication at every dose, free overnight cold-chain shipping and care-team check-ins - no consultation fee, no shipping charge, no insurance.",
      "Per month, welludr ($35, promotional price), embody ($49), altRx ($89) and Medvi's from-$99 price are cheaper than HealthRx's $139 month to month and its $125 on a 3-month agreement; the premium buys the best logistics in the ranking.",
      "A sensible check: a year of HealthRx semaglutide is $1,668 month to month ($139 x 12) or $1,194 on a 12-month agreement ($39 + 11 x $105), against $588 at embody and $420 at welludr ($35 x 12, promotional price); decide whether overnight delivery is worth the difference.",
    ],
    sections: [
      {
        heading: "Read the first-month price correctly",
        body: `<div class="qa"><strong>The short answer</strong>HealthRx's semaglutide is <strong>$139 a month, month to month</strong>, with no agreement. On a 3-month agreement it is <strong>$39 for the first month, then $125/month</strong>; 6 months is $115 and 12 months $105 after the same $39 first month. Tirzepatide is <strong>$244 month to month</strong>, or $39 and then $199, $179 or $159 on a 3-, 6- or 12-month agreement. Those are the figures on HealthRx's site on Dec 6, 2026; its pricing page states "Prices current as of November 27, 2026." The price includes the clinician consult, the medication at every dose, free overnight cold-chain shipping, and ongoing care-team check-ins - no consultation fee, no shipping charge, cash-pay with no insurance.</div><p>That matters because $39 is a first-month price, not the monthly price, and it is not offered month to month: the page states that the selected plan "requires a 3-month agreement." Twelve months of semaglutide comes to $1,668 month to month ($139 x 12) or $1,194 on a 12-month agreement ($39 + 11 x $105). Until Dec 6, 2026 this page listed $125 as a monthly plan with no commitment; that was our error, and $125 is the 3-month agreement rate. Check the plan terms at checkout; with that in mind, the comparisons get interesting.</p>`,
      },
      {
        heading: "The year table - where HealthRx competes",
        body: `<p>Price a full year of semaglutide at every provider's real rate and structure:</p><table><tr><th>Provider</th><th>Billing</th><th>Year total</th></tr><tr><td>welludr</td><td>$35/mo promotional price (read Nov 26, 2026), Monthly Plan</td><td>$420</td></tr><tr><td>embody</td><td>$49/mo flat; pause or adjust any time (embody's words)</td><td>$588</td></tr><tr><td>altRx</td><td>$89/mo flat, pause anytime</td><td>$1,068</td></tr><tr><td>Medvi</td><td>from $99/mo, all-inclusive</td><td>$1,188</td></tr><tr><td><strong>HealthRx</strong></td><td><strong>$139/mo, month to month (12-month agreement: $39, then $105/mo = $1,194)</strong></td><td><strong>$1,668</strong></td></tr><tr><td>SHED</td><td>$199/mo + coaching</td><td>$2,388</td></tr><tr><td>DirectMeds</td><td>$249/mo (sublingual)</td><td>$2,988</td></tr></table><p>Read honestly: four providers charge less per month than HealthRx's $139, three of them (embody, altRx, Medvi) at flat monthly prices. What the extra $40-$104 a month ($139 - $99 and $139 - $35) buys at HealthRx is <strong>overnight cold-chain delivery on every shipment</strong> - the best logistics in the ranking - plus dose-stable pricing and LegitScript-certified fulfillment. That's the real trade: paying a premium over the budget tier for premium shipping, while still below SHED and DirectMeds.</p>`,
      },
      {
        heading: "What do HealthRx's 3-, 6- and 12-month agreements cost?",
        body: `<p>HealthRx's site (read Dec 6, 2026) lists three agreement lengths under "Commit & Save", each with a $39 first month:</p><table><tr><th>Plan</th><th>Semaglutide</th><th>Tirzepatide</th><th>Our arithmetic, semaglutide</th></tr><tr><td>Month to month, no agreement</td><td>$139/mo</td><td>$244/mo</td><td>12 x $139 = $1,668 a year</td></tr><tr><td>3-month agreement</td><td>$39, then $125/mo</td><td>$39, then $199/mo</td><td>$39 + 2 x $125 = $289 for 3 months</td></tr><tr><td>6-month agreement</td><td>$39, then $115/mo</td><td>$39, then $179/mo</td><td>$39 + 5 x $115 = $614 for 6 months</td></tr><tr><td>12-month agreement</td><td>$39, then $105/mo</td><td>$39, then $159/mo</td><td>$39 + 11 x $105 = $1,194 for 12 months</td></tr></table><p>HealthRx shows the agreement rates with "10% member savings already applied" and a free membership it values at $240 a year, and offers a further 5% off for paying upfront (HealthRx's wording; we have not priced the upfront option). Month to month has no $39 first month. A dose change or tolerance issue could reshape your plan - the scenarios covered in <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">how long semaglutide takes to work</a>. A reasonable path: start month to month, or run 2-3 months at a flat-rate provider (<a href="/weight-loss/reviews/embody">embody, $49 flat</a>) to confirm fit, and ask HealthRx what you owe if you end an agreement early before you sign one.</p>`,
      },
      {
        heading: "Is HealthRx's tirzepatide competitively priced?",
        body: `<p>HealthRx's tirzepatide ($244 month to month, or $199 after a $39 first month on a 3-month agreement) competes in a different weight class: <a href="/weight-loss/reviews/wellmedr">welludr charges $65 (promotional price, read Nov 26, 2026)</a>, <a href="/weight-loss/reviews/embody">embody $99</a>, <a href="/weight-loss/reviews/altrx">altRx $149</a> for the same active ingredient - all billed monthly (Medvi lists no tirzepatide price in our index). HealthRx's tirzepatide case rests on its overnight logistics, not its price. If tirzepatide is your medication and delivery speed isn't your priority, shop that tier first.</p><p class="cta-row"><a href="/weight-loss/reviews/healthrx">→ Full HealthRx review with everything the plan includes</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current terms on the provider's site.</p>`,
      },
    ],
  },
  {
    slug: "healthrx-alternatives",
    title: "HealthRx Alternatives 2026: Six Options, Priced",
    description:
      "Six HealthRx alternatives if $139 month to month (or a 3-month agreement at $125) is too high or you want a track record - from embody's $49 to welludr's $35.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-08-21",
    updatedAt: "2026-12-06",
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Shoppers leave HealthRx for three reasons: $139 month to month (or $125 on a 3-month agreement) is above several monthly rivals, the newer brand lacks a track record, or tirzepatide at $244 month to month ($199 on a 3-month agreement) is beatable.",
      "Lower monthly price: embody is $49/month flat (embody says you can pause or adjust at any time) with a refund if not approved ($90 a month below HealthRx's $139 month-to-month price); altRx ($89, pause anytime) adds Buy Now, Pay Later.",
      "Track record: welludr pairs $35/month (promotional price, read Nov 26, 2026) with a weight-loss warranty and, per its site, 100,000 patients across the U.S. (read Nov 26, 2026); Medvi (from $99) brings video visits and a dietician on every plan.",
      "Tirzepatide: welludr $65, embody $99 and altRx $149 all beat HealthRx's $244 month to month and its $199 on a 3-month agreement - monthly gaps of $95-$179 against $244 ($244 - $149 and $244 - $65).",
    ],
    sections: [
      {
        heading: "Why people balk - and what each objection points to",
        body: `<div class="qa"><strong>The short answer</strong>Shoppers leave HealthRx because $139 a month with no agreement (or $125 on a 3-month agreement, read Dec 6, 2026) is above several monthly rivals, the newer brand lacks a track record, or tirzepatide at $244 month to month is beatable. For a lower monthly price, embody is $49 a month flat (embody says you can pause or adjust at any time) and altRx ($89, pause anytime) adds Buy Now, Pay Later; for a track record, welludr pairs $35 a month with a weight-loss warranty and Medvi brings video visits and a dietician on every plan; for tirzepatide, welludr $65 (promotional prices, read Nov 26, 2026), embody $99 and altRx $149 all beat both $244 and the $199 agreement rate.</div><p>HealthRx's program itself audits well (LegitScript-certified, clinician-gated, overnight cold-chain - the case is in <a href="/weight-loss/articles/is-healthrx-legit">our legitimacy investigation</a>). When shoppers walk away, it's for one of three reasons: the <strong>$139 month-to-month price</strong> is above several rivals, the <strong>newer brand</strong> hasn't earned trust yet, or <strong>tirzepatide at $244</strong> is beatable. Each objection has a precise best answer - not a generic list.</p>`,
      },
      {
        heading: "Objection: \"The monthly price is too high\" → embody, then altRx",
        body: `<p><a href="/weight-loss/reviews/embody">embody</a> is the flat-rate pick: <strong>$49/month flat</strong>, which embody says you can pause or adjust at any time, and your total exposure on month one is $49. It keeps most of what makes HealthRx attractive (LegitScript certification, <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">503A pharmacies</a>, free expedited delivery with no timeline guaranteed, vs overnight) and adds a partial refund (unused portion less services rendered) if a provider doesn't approve you. It's also cheaper per month: $49 vs $139 month to month, or vs $125 on HealthRx's 3-month agreement. <a href="/weight-loss/reviews/altrx">altRx</a> ($89/month, pause anytime) is the runner-up with a twist - Buy Now, Pay Later, which suits anyone who wants to spread the cost.</p>`,
      },
      {
        heading: "Objection: \"newer brand, no track record\" → welludr or Medvi",
        body: `<p>Track record shopping has two ends. <a href="/weight-loss/reviews/wellmedr">welludr</a> pairs budget pricing (<strong>$35/month</strong> (promotional price, read Nov 26, 2026) billed monthly) with scale: its site says its GLP-1 medications have been used by 100,000 patients across the U.S. (read Nov 26, 2026), plus a weight-loss warranty. <a href="/weight-loss/reviews/medvi">Medvi</a> (from $99/month, all-inclusive) brings video visits and a dietician on every plan. Both are established programs - we ran the direct matchup in <a href="/weight-loss/healthrx-vs-medvi">HealthRx vs Medvi</a>.</p>`,
      },
      {
        heading: "Objection: \"tirzepatide pricing\" → four cheaper doors",
        body: `<p>HealthRx's tirzepatide is $244 a month with no agreement, or $199 a month after a $39 first month on a 3-month agreement (read Dec 6, 2026); three providers beat both figures outright: <a href="/weight-loss/reviews/wellmedr">welludr at $65 (promotional price, read Nov 26, 2026)</a>, <a href="/weight-loss/reviews/embody">embody at $99</a>, <a href="/weight-loss/reviews/altrx">altRx at $149</a>. Against the month-to-month price, monthly gaps run $95-$179 ($244 - $149 and $244 - $65).</p><table><tr><th>Alternative</th><th>Semaglutide</th><th>Upfront exposure</th><th>Beats HealthRx on</th></tr><tr><td>embody</td><td>$49/mo</td><td>$49</td><td>Flat monthly rate, refund policy, monthly price</td></tr><tr><td>welludr</td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>One month</td><td>Price + a warranty (its site says 100,000 patients)</td></tr><tr><td>altRx</td><td>$89/mo</td><td>One month (BNPL)</td><td>Flexibility + brand-name shelf</td></tr><tr><td>DirectMeds</td><td>$249/mo (sublingual)</td><td>One month</td><td>Needle-free format</td></tr><tr><td>Medvi</td><td>from $99/mo</td><td>One month</td><td>Support + video visits</td></tr><tr><td>SHED</td><td>$199/mo</td><td>One month</td><td>Coaching + money-back guarantee</td></tr></table><p>And the counter-case for staying: if overnight delivery matters to you and a 3-month agreement does not put you off, none of the objections apply - HealthRx at $125 after a $39 first month, with the best logistics in the ranking, is exactly what it claims to be.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Sixty seconds to a personalized answer: take the matching quiz</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
  // ═════ Sprout ═════
  {
    slug: "is-sprout-legit",
    title: "Is Sprout Legit? An Honest Audit (2026)",
    description:
      "Sprout sells compounded semaglutide from $99/month on a 12-month plan, with 2-day fulfillment and a brand-name Wegovy option. We audited the fine print.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-23",
    updatedAt: "2026-09-24",
    heroColor: "#EAF6EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Sprout passes the clinical test: an online medical intake reviewed by a licensed provider, prescription medication only, and shipping within 2 days of approval.",
      "Published prices (verified November 3, 2026): compounded semaglutide from $99/month and tirzepatide from $149/month on the 12-month plan ($149 and $199 month to month), brand-name Wegovy from $1,799/month.",
      "Choosing Sprout trades a longer track record for speed, personalization and the Wegovy option; risk-averse buyers may prefer a longer-established provider.",
    ],
    sections: [
      {
        heading: "The audit has to work differently for a newer brand",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Sprout passes the clinical test, with an online medical intake reviewed by a licensed provider, prescription medication only and shipping within two days of approval, and its published prices are clear: compounded semaglutide from $99 a month and tirzepatide from $149 on the 12-month plan ($149 and $199 month to month), brand-name Wegovy from $1,799.</div><p>Sprout is a newer brand, so the honest audit runs on two tests: does the clinical process have a real gate, and do the published prices survive contact with the checkout page?</p><p>Sprout passes the first test the way every legitimate telehealth provider does: an online medical intake reviewed by a licensed provider who decides whether GLP-1 treatment is appropriate. Prescription medication only - there's no "skip the doctor" path, which is exactly what you want to see. If prescribed, the medication ships within 2 days of approval.</p>`,
      },
      {
        heading: "Does Sprout's pricing hold at checkout?",
        body: `<p>Sprout's published structure is simple: <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded semaglutide from <strong>$99/month</strong></a> on the 12-month plan ($1,188 billed upfront), $110 on the 6-month plan, $125 on the 3-month plan and $149 month to month; compounded tirzepatide from <strong>$149/month</strong> on the same ladder ($160, $180 and $199); and - genuinely unusual for a mid-tier provider - brand-name <strong>Wegovy from $1,799/month</strong>. The price is the same at any dose, there's no membership fee, and plans renew until cancelled - you can cancel any time before the next refill. No teaser rate that balloons after month one; the trade-off is commitment, since the lowest rates need the longer plans and the 12-month plan is billed upfront.</p>`,
      },
      {
        heading: "So - is Sprout legit?",
        body: `<p>Yes, with the caveats stated plainly: licensed-provider review before any prescription, published prices that hold, and 2-day fulfillment. What it can't yet offer is a long track record - it is a newer brand with no million-patient claim - so risk-averse buyers may prefer a longer-established provider. If you go with Sprout, you're trading track record for speed, personalization and the Wegovy option.</p><p class="cta-row"><a href="/weight-loss/reviews/sprout">→ Read the full Sprout review: plans and pricing</a></p><p class="cta-row"><a href="/weight-loss/embody-vs-sprout">→ How Sprout stacks up against embody's $49 flat price</a></p><p>This article is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "sprout-cost",
    title: "Sprout Cost 2026: From $99/Month - The Math Explained",
    description:
      "Sprout's GLP-1 pricing: semaglutide from $99/month and tirzepatide from $149 on the 12-month plan ($149/$199 monthly); brand Wegovy $1,799. The full math.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-23",
    updatedAt: "2026-11-22",
    heroColor: "#EAF6EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Sprout's compounded semaglutide costs $99/month on the 12-month plan ($1,188 billed upfront), $110 on the 6-month plan, $125 on the 3-month plan or $149 month to month; tirzepatide is $149, $160, $180 or $199 on the same plans; brand-name Wegovy is from $1,799/month.",
      "First-year math: $1,188 for semaglutide and $1,788 for tirzepatide on the 12-month plan, billed upfront, or $1,588 and $2,188 month to month with the first-month discount; $21,388+ for Wegovy - which altRx lists $220/month cheaper at $1,579.",
      "On semaglutide, Sprout's 12-month $99 prices tied-fourth of eight with Medvi's from-$99 price - welludr $35, embody $49 and altRx $89 undercut it; month to month, its price is $149.",
      "The premium buys 2-day fulfillment, the option to move to brand-name Wegovy without switching providers, and fast named-human support - if none of those matter, the value tier wins.",
    ],
    sections: [
      {
        heading: "Four plan lengths, one discount",
        body: `<div class="qa"><strong>The short answer</strong>Sprout costs <strong><a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">from $99/month for compounded semaglutide</a></strong> and <strong>from $149/month for compounded tirzepatide</strong> on its 12-month plan (billed upfront: $1,188 and $1,788), $110 and $160 on the 6-month plan, $125 and $180 on the 3-month plan, or <strong>$149 and $199 month to month</strong> with no commitment - the same price at any dose, with no membership fee. Brand-name Wegovy is <strong>from $1,799/month</strong>. Prescriptions ship within 2 days of approval.</div><p>Treatment starts fast, but the number to budget against is the ongoing rate - so here's the year, priced honestly.</p>`,
      },
      {
        heading: "The 12-month math",
        body: `<p>GLP-1 treatment is measured in months, so annual cost is the honest unit:</p><table><tr><th>Plan</th><th>12-month plan (billed upfront)</th><th>Month to month</th><th>First year month to month</th></tr><tr><td>Compounded semaglutide</td><td>$99/mo ($1,188)</td><td>$149</td><td>$1,788</td></tr><tr><td>Compounded tirzepatide</td><td>$149/mo ($1,788)</td><td>$199</td><td>$2,388</td></tr><tr><td>Brand-name Wegovy</td><td>-</td><td>from $1,799</td><td>$21,588+</td></tr></table><p>The 12-month plan is the cheapest year if you're sure of it; plans renew until cancelled, and you can cancel any time before the next refill.</p><p>The Wegovy row isn't a typo - that's what a year of brand-name medication costs cash-pay, and it's why the compounded lane exists. If brand-name matters to you, note that <a href="/weight-loss/reviews/altrx">altRx</a> lists Wegovy at $1,579/month - $220/month less - alongside Ozempic and Zepbound.</p>`,
      },
      {
        heading: "How does Sprout's price compare to other providers?",
        body: `<p>Against every provider's real listed semaglutide price: <a href="/weight-loss/reviews/wellmedr">welludr</a> $35 (promotional price, read Nov 26, 2026), <a href="/weight-loss/reviews/embody">embody</a> $49 flat, <a href="/weight-loss/reviews/altrx">altRx</a> $89, then Sprout's 12-month $99 tied with <a href="/weight-loss/reviews/medvi">Medvi</a>'s from $99, <a href="/weight-loss/reviews/healthrx">HealthRx</a> $139 month to month (or $125 after a $39 first month on a 3-month agreement), <a href="/weight-loss/reviews/shed">SHED</a> at $199 with coaching, and <a href="/weight-loss/reviews/directmeds">DirectMeds</a> $249 for sublingual semaglutide. <a href="/weight-loss/reviews/trimrx">TrimRx</a> is left out because it publishes no per-drug semaglutide price we could read on Nov 26, 2026 (plans from $149). On its 12-month plan Sprout prices tied-fourth of eight on the same molecule; month to month, its price is $149.</p><p>So what does the premium over the value tier buy? Two concrete things and one soft one: fulfillment within 2 days (only embody, DirectMeds and HealthRx match or beat that), the option to move to brand-name Wegovy without switching providers, and the personalized-plan onboarding its reviews praise. If none of those move you, the <a href="/weight-loss/cheapest-glp1">cheapest-GLP-1 index</a> is the better shopping list.</p>`,
      },
      {
        heading: "Worth it, or walk?",
        body: `<p><strong>Worth it:</strong> switchers timing a transition who can't absorb a shipping gap, anyone who wants the Wegovy door left open, and people who value fast, named-human support - "shout out to Frank" appears in more than one review for a reason.</p><p><strong>Walk:</strong> if price per milligram is the whole decision. The same compounded semaglutide runs $35-$99 across the value tier, and over a year that difference funds a vacation.</p><p class="cta-row"><a href="/weight-loss/sprout-vs-wellmedr">→ The extreme version of that choice: Sprout vs welludr's $35 (promotional price, read Nov 26, 2026), compared</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing - confirm current terms on Sprout's site.</p>`,
      },
    ],
  },
  {
    slug: "sprout-alternatives",
    title: "Best Sprout Alternatives 2026 (From $49/mo)",
    description:
      "Six real alternatives to Sprout's GLP-1 program ($99/month on a 12-month plan), from welludr at $35 to altRx's three-brand shelf, by reason to switch.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-08-23",
    updatedAt: "2026-09-24",
    heroColor: "#EAF6EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "People leave Sprout for price (its $149 month-to-month semaglutide sits $50-90/month above the value tier), track record (it is a newer brand), or a bigger brand-name selection.",
      "welludr sells the same compounded semaglutide for $35/month (promotional price) with a warranty - $768/year less than Sprout's 12-month plan; Sprout's counter is 2-day fulfillment vs 3-5 days.",
      "altRx is the only other ranked provider with brand-name medication, and does it bigger and cheaper - Ozempic $1,149, Zepbound $1,249, Wegovy $1,579 - plus $89 compounded semaglutide with BNPL.",
      "Other exits: embody $49 flat with free expedited cold-chain delivery, Medvi from $99 with coaching and video visits, HealthRx $139 month to month (or $125 after a $39 first month on a 3-month agreement), DirectMeds $249 with needle-free drops.",
    ],
    sections: [
      {
        heading: "Name the reason before you name the alternative",
        body: `<div class="qa"><strong>The short answer</strong>People leave Sprout for price, since its $149 month-to-month semaglutide sits $50 to $90 a month above the value tier, for track record, since it is a newer brand, or for a bigger brand-name selection. welludr sells the same compounded semaglutide for $35 a month (promotional price, read Nov 26, 2026) with a weight-loss warranty; altRx is the only other ranked provider with brand-name medication, at Ozempic $1,149, Zepbound $1,249 and Wegovy $1,579 plus $89 compounded semaglutide; embody, Medvi, HealthRx and DirectMeds are the other exits.</div><p>People shop for Sprout alternatives for three distinct reasons, and each points somewhere different. If it's <strong>price</strong> - Sprout's $149 month-to-month semaglutide sits $50-90/month above the value tier - the answer is the budget lane. If it's <strong>track record</strong> - Sprout is a newer brand - the answer is a longer-established provider. And if it's <strong>brand-name selection</strong> - Sprout stocks Wegovy only, at $1,799 - the answer is the one provider with a bigger, cheaper shelf.</p>`,
      },
      {
        heading: "The map, by what you'd actually gain",
        body: `<table><tr><th>Alternative</th><th>Semaglutide</th><th>What it beats Sprout on</th><th>What you give up</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$35/mo (promotional price, read Nov 26, 2026)</td><td>Price + warranty</td><td>2-day speed; Wegovy option</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49/mo</td><td>Price, free expedited cold-chain delivery, LegitScript</td><td>Brand-name option</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$89/mo</td><td>Price + 3-brand shelf incl. cheaper Wegovy</td><td>Speed (5-7 day shipping)</td></tr><tr><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>from $99/mo</td><td>Price + coaching + video visits</td><td>Brand-name option</td></tr><tr><td><a href="/weight-loss/reviews/healthrx">HealthRx</a></td><td>$139/mo*</td><td>Overnight delivery, LegitScript</td><td>Higher monthly price</td></tr><tr><td><a href="/weight-loss/reviews/directmeds">DirectMeds</a></td><td>$249/mo</td><td>Needle-free sublingual drops</td><td>Brand-name option</td></tr></table><p>*Month to month; HealthRx is $125 after a $39 first month on a 3-month agreement (read Dec 6, 2026). Every provider here gates treatment behind a licensed-provider review - that never varies, and shouldn't.</p>`,
      },
      {
        heading: "The two matchups that decide it for most people",
        body: `<p><strong>Sprout vs the price floor:</strong> <a href="/weight-loss/reviews/wellmedr">welludr</a> sells the same compounded semaglutide for $35/month (promotional price, read Nov 26, 2026) with a weight-loss warranty - $768/year less than Sprout's 12-month plan ($99 less $35, times 12). Sprout's counters are real but narrow: 2-day fulfillment vs 3-5 business days, Wegovy on the shelf, and a month-to-month option at $149. The full head-to-head is in <a href="/weight-loss/sprout-vs-wellmedr">Sprout vs welludr</a>.</p><p><strong>Sprout vs the other brand shelf:</strong> <a href="/weight-loss/reviews/altrx">altRx</a> is the only other provider we rank with brand-name medication, and it does it bigger and cheaper - Ozempic $1,149, Zepbound $1,249, Wegovy $1,579 - on top of $89 compounded semaglutide with BNPL. Sprout's remaining edge there is pure speed: 2 days vs 5-7. That comparison is in <a href="/weight-loss/altrx-vs-sprout">altRx vs Sprout</a>.</p><p class="cta-row"><a href="/weight-loss/find-your-match">→ Six questions, one personalized answer: take the matching quiz</a></p><p>This article is general information, not medical advice. Prices as listed at the time of writing.</p>`,
      },
    ],
  },
];
