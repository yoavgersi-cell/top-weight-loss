import Link from "next/link";
import { ArrowBigUp, MessageSquare } from "lucide-react";
import { ExpandableText } from "./expandable-text";

// ───── Verified Reddit community feedback ─────
// Single source of truth for real Reddit material, shared by the review pages
// (stacked thread layout) and the battle pages (carousel). Every field renders
// only when the source screenshot captured it - never estimated. Add a
// provider here only when real source material exists. All excerpts were
// captured against weight-loss offers, so callers gate rendering to that
// vertical.

export type RedditReply = { author: string; body: string };
export type RedditThread = {
  subreddit?: string; // "r/telehealth" - omit if the screenshot didn't show it
  author: string; // reddit username without the u/ prefix
  age?: string; // "6mo ago"
  title?: string; // post title; absent for standalone comments
  upvotes?: number; // only when visible in the source screenshot
  commentCount?: number; // only when visible in the source screenshot
  body: string[]; // real excerpt paragraphs
  replies?: RedditReply[];
  url?: string; // the thread's permalink, only when the operator supplied it
  topic?: string; // why the thread is on the page - derived from its content, e.g. "Fulfillment / pricing"
  // A medical reviewer's note shown beside the excerpt. Used when a verbatim
  // testimonial contains an unsupported or safety-relevant claim: the quote is
  // never altered, the note sits beside it. Added only on a logged review.
  clinicianNote?: string;
  // A source-cited safety note (FDA / drug label) shown beside the excerpt.
  // NOT attributed to any reviewer - it stands on its own citation. Used when a
  // verbatim post describes something FDA or a label advises against.
  safetyNote?: string;
};

export const REDDIT_COMMUNITY_FEEDBACK: Record<
  string,
  // `themes`: a 1-2 sentence human summary of what keeps coming up in this
  // provider's threads - rendered as the "What we found" synthesis on battle
  // pages. Write it from the displayed threads only, good and bad alike.
  // `vertical`: the vertical the threads were captured for; entries without
  // one are the original weight-loss research. Render sites match it against
  // the page's vertical so an id collision can never surface the wrong data.
  { intro: string; threads: RedditThread[]; takeaway: string; themes?: string; vertical?: string }
> = {
  altrx: {
    themes:
      "Two first-order threads tell the same story: an asynchronous sign-up with no video visit, approval within hours to a day, a nurse practitioner's message spelling out the approved doses, and cooler-shipped vials on UPS Next Day Air - a 10/10 from one poster and 'probably the best deal I've seen' from the other, who paid $780 for six months through AfterPay. The honest counterweights: one customer found the compounded additive blend (glycine/B12) caused dehydration and arthritis-type pains that faded as levels dropped, a fresh signup was still waiting on a script a day in, one cooler arrived with its ice packs melted, and the second poster notes that the main concern she sees from others is protecting your payment method.",
    intro:
      "AltRX comes up in GLP-1 forums mostly around its first-month tirzepatide offers and the pharmacies that fill them - here's how real users describe the sign-up, the approval, the shipping and the first shots, praise and caveats alike.",
    threads: [
      // Operator-supplied screenshots, Oct 22, 2026 (r/tirzdeals, "3mo ago" as
      // displayed). Post and replies transcribed verbatim; the post's upvote
      // count was not in the capture, so it is omitted.
      {
        subreddit: "r/tirzdeals",
        author: "nurse-emc4527",
        topic: "First order / approval / shipping",
        age: "3mo ago",
        title: "AltRx Experience :)",
        body: [
          "Okay, so I am new to GLP and was really just waiting to find a more affordable option to start and AltRx came up. I have never posted a Reddit thread until now and I felt the need to share my experience because I know there's a lot of negative reviews about this telehealth platform and wanted to give other people hope!! Lol. So I live in Ohio and everything was asynchronous meaning no video appointment was needed. I signed up and requested treatment 7/11 (chose 6 month option and paid with AfterPay with my first payment not being due until August which was great!! Total was $780 so payments with a little interest comes out to ~$140 a month for 6 months) and got approved next day 7/12. The NP sent a long message thru my portal including what she approved me for (three month supply of Tirz/b12 2.5 mg, 5 mg, and 7.5 mg increasing dose every 4 weeks from Evoluciona) and risks/benefits which I appreciated. After three months I am expected to check in and request a refill for another 3 months that I paid for. Anyway, I didn't get shipping notification until Friday that same week 7/17 and it was by UPS Next Day Air Saver. Being that it was the weekend, it arrived 7/20 which I'm not mad about because I've read that 3-day shipping is standard. I received my package in a cooler with ice packs which were melted and meds were room temperature but I'm assuming not for too long. Everything was well-packaged!! Placed them in the fridge right away and waiting until tonight to administer first dose! I'll continue posting my updates on this thread :)",
        ],
        replies: [
          {
            author: "Goats-n-Hens",
            body: "Yes, AltRX has been good to deal with every single time. I like them!!!",
          },
          {
            author: "nurse-emc4527",
            body: "I really hope I do well with it because, if so, I'm sticking with them! It's probably the best deal I've seen.",
          },
          {
            author: "Particular_Baby_2081",
            body: "Thank you for the update I'm thinking of placing an order but was worried.",
          },
          {
            author: "nurse-emc4527",
            body: "No I get it. I think the main concern I'm noticing from everyone with altrx is having to protect your payment method. Otherwise, I've had a great experience so far and I've read some good things about Evoluciona",
          },
        ],
        safetyNote:
          "Safety note (FDA, concerns with unapproved GLP-1 drugs, current as of Dec 18, 2026): Do not follow this example. FDA advises against using an injectable GLP-1 that arrives warm or without enough refrigeration. Contact the pharmacy for a replacement.",
      },
      {
        author: "Any_Style_4939",
        topic: "Fulfillment / pricing",
        age: "3mo ago",
        title: "MY ALTRX EXPERIENCE!!",
        body: [
          "On June 1st I signed up with AltRX for their 1st month offer of $129. I was approved for highest dose of 15mg about 4 hours after filling out the form. I was prescribed Tirzepatide with Glycine & B12. It was sent to Strive Pharmacy the same day (Monday). Yesterday (Tuesday June 2) it shipped with UPS Next Day Air Delivery!! I received it this morning!! It came in a cooler with 4 frozen ice packs. I got 2 30mg vials for a total of 60mg!! The BUD on both is August 9, 2026. I'm so happy with this order!! I wish their monthly price was cheaper!! I give them a 10/10 for sure!!",
        ],
        replies: [
          {
            author: "Spawnofkitty",
            body: "Awww some strive i love that for you! Glad it went well 💪",
          },
          {
            author: "Western_Silver2004",
            body: "I placed an order with AltRX yesterday and got a message this morning saying that a medical provider was assigned. How long has it taken from this point? Still no updates",
          },
          {
            author: "Any_Style_4939",
            body: "I signed up June 1st Monday morning at 8am. Monday afternoon about 12:30pm I had a medical provider. Monday around 1-1:30pm my script was sent to the pharmacy. So for me everything took about 5 1/2 hours. My medication shipped out June 2nd Tuesday. It arrived the next day.",
          },
          {
            author: "IndicationBrave8817",
            body: "Tell me how you like Strive once you try them. I got the same deal from ALTRx! I tried my first shot the previous week and unfortunately for me it dehydrated me so bad even after having electrolytes & caused arthritis type of pains which went away as the medication levels dropped over the week. I was excited about Strive but looks like my body can't do additives! Would love to hear your experience with strive.",
          },
        ],
        clinicianNote:
          "Nutrition note (María Belén Riselli Pesci, Licensed Nutritionist (Argentina)): Added B12 does not replace a review of your diet or nutrient levels.",
        safetyNote:
          "Safety note (tirzepatide prescribing information): 15 mg is the maximum dose, not a starting dose. The labelled start is 2.5 mg once weekly for four weeks, increased in 2.5 mg steps no faster than every four weeks. A starting or restarting dose is a prescriber's decision.",
      },
    ],
    takeaway:
      "The recurring theme is fast, careful fulfillment: sign-up to prescription in hours or by the next day, a clinician's message laying out the approved doses, cold-chain shipping (a cooler with ice packs on UPS Next Day Air) and strong first impressions - a 10/10 from one poster, 'probably the best deal I've seen' from another who chose a six-month plan on AfterPay. The honest caveats: the compounded additive blend didn't sit well with one user (dehydration, joint pains that eased as levels dropped), intake timing can vary (a new signup was still waiting on a script a day in), one cooler's ice packs had melted by delivery, and the forum's recurring worry is protecting your payment method. Real, checkable experiences on both sides.",
  },
  winona: {
    vertical: "hrt",
    themes:
      "Three threads, one pattern: the no-video, all-online flow (free until you approve the prescription) is what pulls people in, and responsive doctors who adjust treatment plans keep them - alongside honest adjustment-period questions like a new user asking about side effects five days in.",
    intro:
      "Winona comes up in menopause forums mostly through word of mouth - here's how real users describe the consultation, the treatments and the first weeks.",
    threads: [
      {
        author: "Seafoam_Otter",
        age: "2y ago",
        title: "How does the consultation work? Do you have to do a video call, or just answer questions online?",
        body: [
          "ETA: I think you actually recommended this to me in a different post, so I'm obviously looking into it. lol Thanks for mentioning it!",
        ],
        upvotes: 2,
        replies: [
          {
            author: "Calm_Piece6753",
            body: "You just answer questions online. This was one of the reasons I picked them because I hate phone calls, and I hate video calls even more! There's a survey and then a free section to write whatever you want to the doctor. That's all free and you only buy it if you approve the prescription. They're also really responsive to chat messages. So far I have nothing bad to say about them.",
          },
        ],
      },
      {
        author: "MarchAccomplished397",
        age: "2y ago",
        body: [
          "I'm using them. I use the compounded bi-est with progesterone cream. Vaginal estradiol. Estriol/tret face cream. DHEA. The doctors are very responsive to questions and can make/suggest adjustments to your treatment plan as you get established with dosages, etc.",
        ],
        upvotes: 3,
        replies: [
          {
            author: "MarchAccomplished397",
            body: "I have annual mammograms through my regular doctor. I can't remember if the Winona intake forms asked me about it. I know I didn't have to send over records or anything. Probably a bigger deal if you have a family history of breast cancer or BRCA gene.",
          },
        ],
      },
      {
        author: "kitchen_goblin69",
        age: "1y ago",
        body: [
          "Okay new user - I've only been in it five days. So far I can tell a remarkable difference in energy level (I can go all day without wanting to nap at all) but, is anyone else experiencing a decrease in sex drive? It's killing me. I know I'm only five days in but my bf is already irritated.",
        ],
        upvotes: 3,
      },
    ],
    takeaway:
      "The consultation flow is the recurring hook: all online, no video calls, free until you approve the prescription - and doctors described as responsive, adjusting plans as dosages settle. The five-days-in post is the honest counterweight: early treatment comes with an adjustment period and real questions, which is exactly what the physician follow-up is for.",
  },
  midi: {
    vertical: "hrt",
    themes:
      "Both threads orbit the same two points: clinicians who actually know menopause medicine (the reason both writers left their regular doctors), and costs that landed soft either way - one writer's Anthem PPO covered everything beyond copays, the other paid out of pocket via Kaiser and still called it very reasonable.",
    intro:
      "Menopause forums are famously hard on providers - dismissive doctors are the default complaint. That's what makes these Midi threads stand out: specifics about clinicians, insurance and money.",
    threads: [
      {
        author: "NorCalChica1",
        age: "3y ago",
        body: [
          "MIDI has been a godsend! I'm 47, had a partial hysterectomy for a health issue at 34. My docs have been totally useless in being able to effectively address the symptoms I've had with fluctuating hormones even before I entered peri menopause.",
          "I had done a lot of research and wanted HRT and the MIDI physicians were so knowledgeable about the pros/cons of different options. I have Anthem Blue Cross PPO and besides my usual copay, Anthem has covered everything (including my meds). I cannot recommend MIDI enough. I feel so much better and my body is functioning better than it has in decades.",
        ],
        upvotes: 10,
        replies: [
          {
            author: "McNamara71",
            body: "Wow! Thank you for this amazing review! I'm creating my account on midi's website now. I'm 16 weeks post-op from a total hysterectomy and none of the drs in my area will discuss HRT.",
          },
        ],
      },
      {
        author: "[deleted]",
        age: "3y ago",
        body: [
          "I have been using them since Dec 1 for bHRT. My clinician has been AMAZING. I have Kaiser, so I pay out of pocket, and it's still been very reasonable. I am so relieved to have found them.",
        ],
        upvotes: 7,
        replies: [
          {
            author: "elle_dog",
            body: "You should get labs done to baseline where you are. Midi can help tell you what you need.",
          },
        ],
      },
    ],
    takeaway:
      "Two different insurance realities, one verdict: with an Anthem PPO everything beyond copays was covered, and even paying out of pocket through Kaiser the writer called it very reasonable. The recurring thread is clinicians who actually engage with menopause medicine - both posts exist because local doctors wouldn't.",
  },
  embody: {
    themes:
      "Two things repeat across the threads above: speed - same-day approval, a vial within a week, a switcher whose order was approved the next day and shipped two days later at their previous dose - and a self-serve model users describe as 'autopilot' that keeps the price low but means little human contact. The gripes are specific: a refill flow one user couldn't find in the dashboard, support replies another called AI-generated, and the wait between approval and the first shipment. The $129 figure users quote is higher than embody's current $99/month tirzepatide price.",
    intro:
      "Recent Reddit comments about embody paint a consistent - and usefully unvarnished - picture. These are excerpts from real public comments:",
    threads: [
      {
        subreddit: "r/compoundedtirzepatide",
        url: "https://www.reddit.com/r/compoundedtirzepatide/comments/1utd6g7/has_anyone_tried_em_ie_embody_the_price_is_good/",
        author: "thegoldstandard55",
        topic: "Dose changes / clinician access",
        age: "13d ago",
        upvotes: 4,
        body: [
          "Embody is great if you don't need to actually talk to anyone. But if you are okay getting the default and starting from the beginning they are great. I used to get Sema from OrderlyMeds and after 1 year and stalling and feeling not so well I quit, then over 5 months I balooned up 20. So I found embody and their new low price for triz and was okay with starting at the 2.5 (or slightly lower because of the b12).",
          "The med check was quick and I was approved same day, got my vial in just one week. Now 3 weeks in they bumped my dose to 5 (or 4.2) and shipped it out already. When I do the check in they will decide if I stick with 5 or go to 7.5 following month. But yeah if I wanted to get 10 from the start that may not have been possible. Everything is on autopilot, that's how they keep costs low.",
        ],
        clinicianNote:
          "Clinician note (Dr. B. Dolapihilla, MBBS): FDA-approved tirzepatide dosing does not include a lower dose because a product adds vitamin B12. Your starting dose and any increases are a prescriber's decision, not something an added ingredient adjusts.",
      },
      {
        subreddit: "r/compoundedtirzepatide",
        url: "https://www.reddit.com/r/compoundedtirzepatide/comments/1utd6g7/has_anyone_tried_em_ie_embody_the_price_is_good/",
        author: "MsButterflyStarr",
        topic: "Switching providers / fulfillment",
        age: "6d ago",
        upvotes: 2,
        body: [
          "I just switched to Embody from NativeMed. I haven't received my scrip yet but the process has been good so far. I placed my order on Monday, dr approved it Tuesday, it shipped today (Thursday) and scheduled to arrive tomorrow. And they matched my last dosage.",
        ],
        replies: [
          {
            author: "dreamy-lover",
            body: "Hi, do you have an update you can share? I was planning on purchasing, but decided to look on Reddit first. Do they send the vial with liquid already mixed in? Also do they send needles?",
          },
          {
            author: "MsButterflyStarr",
            body: "They sent two small vials and 6 needles with alcohol wipes. Everything is ready to go, I just pull 98 units, so almost a full syringe (15mg)",
          },
        ],
      },
      {
        author: "Comfortable_Whole343",
        topic: "Pricing / refills / support",
        age: "2mo ago",
        upvotes: 5,
        body: [
          "I started about a month ago and so far so good. I think they revamped their program cause web med is sponsoring them from what I read. $129 for all levels of tri and no contract and I already moved up my dosages with no issues or kick back. They have been very prompt with responses and mail. My promotion also says if I lose nothing or not satisfied that refund is given.",
        ],
        replies: [
          {
            author: "ArtisticSalamander16",
            body: "How do you submit a refill. I just did my third shot and was told to reach out to them for my next fill once I hit the third. My dashboard doesn't show me a message option though or refill request option. So I'm confused.",
          },
          {
            author: "Comfortable_Whole343",
            body: "Try texting this number [support line] this is how I ask questions and complete my monthly check-ins for refills.",
          },
          {
            author: "Cherryvanillas",
            body: "You can email them [support address] or text [support line]. Let them know why you're reaching out and they'll help you from there. They've always been quick to respond to me and very kind and helpful. You can schedule appointments with providers through email or text too if you need your dose increased. There should be a monthly check in form in your portal as well that you fill out at the end of each month regarding how everything's going with your GLP1.",
          },
          {
            author: "Comfortable-Song8606",
            body: "The kind and helpful responses are AI. No ability to help. Just nice words like “I understand your frustration.”",
          },
        ],
      },
      {
        author: "SaltAvocado9500",
        topic: "Clinical follow-up",
        body: [
          "“Nurse called me today asking have I taken the shot and if yes have I experienced any symptoms.”",
          "Ordered on 8/6, medication delivered 8/14 - with a clinical follow-up call after the first dose.",
        ],
      },
      {
        author: "Next_Sector_7726",
        topic: "Fulfillment",
        age: "6d ago",
        upvotes: 1,
        body: [
          "“I got Sema from Embody. I got my order within a week of being approved. They did overnight shipping.”",
        ],
      },
      {
        author: "Comfortable_Whole343",
        topic: "Pricing / dose changes",
        body: [
          "“$129 for all levels of tri and no contract - I already moved up my dosages with no issues or kick back.”",
        ],
      },
      {
        author: "LondyRocks",
        topic: "Fulfillment / pricing",
        body: [
          "“Arrived the next day from the pharmacy. Packaged nicely with ice packs.”",
          "Three vials at $129 each; the honest catch: about two weeks between approval and the medication actually shipping - transit itself was next-day.",
        ],
      },
      {
        author: "TheseFrosting6548",
        topic: "Fulfillment / billing",
        body: [
          "Order sat at the pharmacy for a couple of days - then, after a comment on embody's Facebook post: “they contacted me right away... rushed my order. I had it next day.”",
          "“They just billed for the 2nd month - the amount is correct.” Gripes: the pharmacy premixed an anti-nausea ingredient without asking, and the 50-unit doses were larger than expected.",
        ],
        clinicianNote:
          "Clinician note (Dr. B. Dolapihilla, MBBS): confirm every active ingredient in a compounded injection with the dispensing pharmacist before you inject it, especially if an ingredient such as an anti-nausea additive was included without your asking.",
      },
      {
        author: "Maybee77",
        topic: "Overall experience",
        body: ["“No complaints.”"],
      },
    ],
    takeaway:
      "The community picture is consistent: delivery is fast once medication ships, dose changes go through without pushback, and the model is deliberately self-serve - 'everything is on autopilot, that's how they keep costs low', as one user put it. The honest watch-outs are the flip side of that: little human contact, a refill process one user had to ask Reddit about, and pipeline time between approval and shipment - if timing matters, order before your current supply runs low. The $129 figures Reddit users mention are higher than embody's current $99/month tirzepatide price.",
  },
  medvi: {
    themes:
      "The posts above are full-year stories, not first impressions: steady results (just under 15% body weight, 40 pounds), dose adjustments when progress stalled, and support that answered. The caveat users raise themselves is the ongoing monthly cost.",
    intro:
      "The most-upvoted recent Reddit threads about Medvi are full-year write-ups rather than first-week impressions. Excerpts from the real posts:",
    threads: [
      {
        subreddit: "r/telehealth",
        author: "marlsygarlsy",
        topic: "Results / clinician access / cost",
        age: "6mo ago",
        title: "Medvi GLP-1 telehealth experience breakdown",
        upvotes: 55,
        commentCount: 8,
        body: [
          "“Within a few days, I heard back from a licensed provider... Most of the communication happened through secure messaging.”",
          "“I did have some mild nausea when my dose increased, but it was manageable and improved after a short time... Around the middle of the year, progress slowed and I hit a plateau. I reached out through the messaging system, and my provider adjusted my dose, which helped me start moving again.”",
          "“After about 12 months, I had lost just under 15 percent of my starting body weight... There were a couple times where replies took longer than expected, but nothing major. The main factor to consider is cost since it is an ongoing monthly expense.”",
          "“It has not been effortless, but it has felt sustainable, which is something I had not experienced before.”",
        ],
        replies: [
          {
            author: "Canadian_Insulin",
            body: "“Clinically speaking, losing around 10 to 15 percent of starting body weight over a year is very much within the expected and healthy range for semaglutide treatment.”",
          },
        ],
      },
      {
        subreddit: "r/productreview",
        author: "External-Neck-7278",
        topic: "Results over a full year",
        age: "6mo ago",
        title: "My 2026 MEDVI review after using it for a full year",
        upvotes: 55,
        commentCount: 31,
        body: [
          "“The first thing I noticed was that my appetite felt different in a calm manageable way rather than feeling like I was constantly fighting hunger.”",
          "“Over the course of the year I lost just over 40 pounds and more importantly I've been able to maintain that loss without feeling burnt out.”",
          "“After a full year I'd say Medvi was worth it for me. Not because it was a miracle solution but because it helped make sustainable weight loss feel possible again.”",
        ],
        replies: [
          {
            author: "Decent_Feature_9060",
            body: "“medvi is the best triz provider i ever had (changed 3 providers so far)”",
          },
          {
            author: "DebuggingDave",
            body: "“I've been using Medvi too and the biggest thing for me was exactly what you said, it quieted the food noise instead of turning weight loss into a daily mental fight.”",
          },
        ],
      },
    ],
    takeaway:
      "The Reddit picture is consistent: the ongoing monthly cost is the caveat users themselves raise - though Medvi's from-$99 starting price (price index, verified Nov 18, 2026) eases it - but the year-long accounts describe exactly what that price buys: medical structure, dose adjustments when progress stalls, and 10-15% body-weight results over a year that felt “sustainable, which is something I had not experienced before.”",
  },
  ro: {
    themes:
      "Real results show up in the threads above - 22 to 60 pounds - and getting started draws consistent praise. The friction that keeps repeating is cost: the most upvoted commenter left over price after an otherwise great experience, and another found the cost breakdown confusing.",
    intro:
      "Reddit's recent Ro threads are unusually rich in real numbers - starting weights, pounds lost, and what people actually pay. Excerpts from the real public comments:",
    threads: [
      {
        author: "Opposite_You3133",
        topic: "Results / pricing",
        age: "5mo ago",
        upvotes: 11,
        body: [
          "“I used Ro for 3 months and dropped 25 lbs. (sw: 180lbs) I personally had a great experience with Ro and they were seamless throughout the whole process.”",
          "“The pricing ended up being the deciding factor for me after those few months, I started with another provider and lost another 30 lbs... my other provider has been great and no shipping issues.”",
        ],
      },
      {
        author: "Upstairs_Procedure33",
        topic: "Results / brand-name via insurance",
        age: "5mo ago",
        upvotes: 1,
        body: [
          "“I have been a member of Ro since Jan 2024, and I am loyal because they delivered what was promised and paid for. I've lost 50-60 lbs. I get my Wegovy shots through insurance and Walgreens.”",
        ],
      },
      {
        author: "Thick_Ad_2011",
        topic: "Results",
        age: "5mo ago",
        body: ["“I've been on Ro for 3 months and have lost 22 pounds! Extremely happy!”"],
      },
      {
        author: "PrestigiousRest7476",
        topic: "Results / cost",
        age: "5mo ago",
        upvotes: 1,
        body: [
          "“I have been on Zepbound 2.5mg vials for two months. I've lost 1 pound. Just one... I'm taking my first 5mg dose today. Hopefully, things will start changing for me soon. It's been expensive and frustrating.”",
        ],
      },
      {
        author: "KitchenYam8596",
        topic: "Pricing clarity",
        age: "4mo ago",
        upvotes: 1,
        body: [
          "“My insurance no longer covers and I had a friend who has great success with Ro!... Could someone explain the cost breakdown to me? It's somewhat confusing.”",
        ],
      },
    ],
    takeaway:
      "The results stories are real and substantial - 22 to 60 pounds across the positive accounts - and the service itself draws little criticism. The recurring friction is exactly what Ro's own pricing pages show: the membership-plus-medication cost structure. One highly upvoted commenter left specifically over price after a great experience, and another calls the cost breakdown \"somewhat confusing.\" If brand-name medication through insurance works for you, Ro's model shines; paying cash, the math deserves a hard look first.",
  },
  wellmedr: {
    themes:
      "Most comments above are short and positive - \"legit,\" a named pharmacy, annual plans at $88-$99/month that match the published rates, and one long-term user paying $129 month to month. The honest exception: one detailed account got fast shipping and good service but saw little progress after 8 weeks.",
    intro:
      "welludr's Reddit footprint is comment-level rather than long write-ups: short, recent verdicts, mostly from people who paid for annual plans. Excerpts from the real public comments:",
    threads: [
      {
        author: "GiraffeNo9896",
        topic: "Month-to-month pricing / pharmacy",
        age: "16d ago",
        upvotes: 1,
        body: [
          "“I love Wellmedr personally. Amazing results, paying $129 month to month been using them since April. Have tried a few others but always go back personally”",
          "Asked by a reply whether “the $129 the only thing you pay?”: “Yes”. Asked which pharmacy fills the orders: “Logos (503a)”.",
        ],
      },
      {
        author: "Fun-Violinist-6449",
        topic: "Pharmacy / pricing",
        age: "2mo ago",
        upvotes: 2,
        body: [
          "“They are legit with their pharmacy in Florida. I did a ton of research and ended up paying for a whole year at 88 a month. I am going on my 3rd month and so far they are great! I'm happy”",
        ],
      },
      {
        author: "Ok_Rub4064",
        topic: "Pricing",
        age: "11d ago",
        upvotes: 1,
        body: [
          "“I am seriously considering switching to Wellmedr. I can get a whole year for $99/month. That's the lowest I've seen.”",
        ],
      },
      {
        author: "Useful-Commercial-49",
        topic: "Switching providers / results",
        age: "4mo ago",
        upvotes: 1,
        body: [
          "“I received it right away. They kept me on the 15mg of Tirz I was already on. Very responsive customer service.”",
          "The honest catch, after leaving a previous provider (RemedyMeds) over refill delays: “I've been in it for 8 weeks and I'm only down 1 pound... I ordered a 6 month supply for $1143 from WellMedr trying to avoid the shipping delays of monthly refills but I'm currently looking for another company because I'm not wasting my time for no results.”",
        ],
      },
      {
        author: "Fun-Violinist-6449",
        topic: "Overall experience",
        age: "2mo ago",
        upvotes: 2,
        body: [
          "“I have been with them 2 months and so far no complaints. I paid for a whole year.”",
        ],
      },
      {
        author: "GlippyApp",
        topic: "Overall experience",
        age: "16d ago",
        upvotes: 2,
        body: ["“We have some members using them and they like them.”"],
      },
      {
        author: "Professional_Tree843",
        topic: "Legitimacy",
        age: "1mo ago",
        upvotes: 1,
        body: ["“They are legit”"],
      },
    ],
    takeaway:
      "The comment-level picture is mostly positive: “legit,” a named pharmacy (one commenter says Florida, another names Logos, a 503A compounder), fast delivery, responsive service, and the prices commenters actually paid on annual plans ($88-$99/month) sit right in the range of welludr's published 12-month rates at the time ($49/month semaglutide, $89/month tirzepatide, lowered to $41 and $71 on October 28, 2026, to $39 and $69 on November 20, 2026, and to $35 and $65 on November 26, 2026). One long-term user reports paying $129 month to month and that it is the only charge - which is what the 12-month pricing structure implies for anyone who skips the annual plan. The honest counterweight is one detailed account of being down only 1 pound after 8 weeks on tirzepatide despite good service - a fair reminder that response to GLP-1 medication varies by person, and no provider's service quality can guarantee results.",
  },
  betterhelp: {
    vertical: "online-therapy",
    themes:
      "Four comments on a shared review thread, one pattern: the anytime-messaging flexibility is what wins people over, and finding the right therapist can take a couple of tries - which is why the easy switching keeps coming up as the feature that matters.",
    intro:
      "BetterHelp threads on Reddit are full of people comparing notes before trying it - here's how real commenters describe the messaging, the matching, and the tries it takes to find the right fit.",
    threads: [
      {
        author: "Opnes123",
        age: "2y ago",
        upvotes: 1,
        body: [
          "Reading your BetterHelp review makes me want to give it another try. I used it last year when I was going through a rough time, and it helped me build better habits around managing stress. My therapist would send me worksheets to work on between sessions, which gave me something tangible to focus on. To be honest, it did take a couple of tries to find someone I clicked with, but once I did, it felt like a real breakthrough.",
        ],
      },
      {
        author: "jeanvicheria",
        age: "2y ago",
        upvotes: 1,
        body: [
          "I never thought online therapy would work for me since I was used to in-person sessions, but I needed something more flexible. My schedule back then was all over the place (and it still is to this day), so having the option to message my therapist anytime was the thing that I needed.",
        ],
      },
      {
        author: "SoryusKozmos",
        age: "2y ago",
        upvotes: 1,
        body: [
          "I've been looking into online therapy and reading different BetterHelp reviews to see if it's a good fit. The ability to switch therapists easily is such a great feature because finding the right match can be tough. It's reassuring to hear that your sessions felt as personal as in-person therapy. I might give it a try, especially for the flexibility!",
        ],
      },
      {
        author: "Monosql",
        age: "2y ago",
        upvotes: 1,
        body: [
          "I've seen mixed BetterHelp reviews, so I wasn't sure what to expect. Your experience makes it sound like a great option for those of us who need therapy but struggle with scheduling in-person visits. The messaging feature between sessions seems like a game-changer!",
        ],
      },
    ],
    takeaway:
      "The flexibility case dominates: messaging your therapist anytime and scheduling around a chaotic life is why these commenters chose online over in-person. The honest notes are just as useful - one commenter says outright it took a couple of tries to find a therapist they clicked with, and another opens with having seen mixed reviews. That's the real BetterHelp experience: matching is a process, and the easy-switching feature exists precisely because of it.",
  },
  talkspace: {
    vertical: "online-therapy",
    themes:
      "Two working-patient comments: relaxed, responsive providers handling complex, overlapping diagnoses - with one honest gripe about the records department rather than the care itself.",
    intro:
      "Talkspace comments on Reddit tend to come from people already in treatment - here's how they describe their providers, in their own words.",
    threads: [
      {
        author: "NeverJustaDream",
        age: "1y ago",
        upvotes: 1,
        body: [
          "It's been a decent experience for me so far. My provider is more relaxed (eg doesn't pressure you into scheduling at the end), and he's responsive. The records department is pretty bad though.",
        ],
      },
      {
        author: "Unlikely-Banana-2184",
        age: "1y ago",
        upvotes: 1,
        body: [
          "So far so good, my therapist just listens to me go through everything, grief, ptsd MDD, GAD, adhd all meshed together 😬",
        ],
      },
    ],
    takeaway:
      "Small sample, consistent picture: providers described as relaxed and responsive, comfortable holding complex overlapping conditions in one treatment. The one complaint is administrative - a \"pretty bad\" records department - which matches the general telehealth pattern where logistics, not clinical care, draw the criticism.",
  },
  talkiatry: {
    vertical: "online-therapy",
    themes:
      "Both comments tell the same two-sided story: the psychiatrists themselves get praised, while billing and back-office - insurance verification, lost forms, unresponsive staff - draw serious, specific complaints.",
    intro:
      "Talkiatry threads on Reddit are unusually consistent: good words for the clinicians, hard words for the office behind them. We show both, because that split is the single most useful thing to know before booking.",
    threads: [
      {
        author: "Happy-Sea-5011",
        age: "4y ago",
        upvotes: 4,
        body: [
          "I tried Talkiatry for anxiety and depression. The provider was good, but the office/billing staff are horrible. They said they took my insurance but didn't actually and I find out after two visits...each costing $300. Then I spent hours calling and emailing them which they reassured me they will escalate...only to find out I'm still responsible for the bill. So ridiculous....talks Talkiatry for giving an already anxious person more anxiety 😑",
        ],
      },
      {
        author: "KentDark",
        age: "10mo ago",
        upvotes: 1,
        body: [
          "I've had good experiences with the clinicians, but not the clinical staff. I've had forms sent to them for a short term disability claim about 6 times over the last month and the staff never always says they haven't received them via fax and email. So I decided to visit their office in Manhattan to get this resolved. At 1pm on a Friday, the office was dark, there was a giant stack of mail on the ground outside in the hallway, a couple of certified letters slid underneath the door, and two other stacks of mail on the other side of the door. In short, I can't say if anyone had been in office for days and certainly aren't reading their mail which are likely sensitive medical records, claims, or other forms.",
        ],
      },
    ],
    takeaway:
      "The pattern is unmistakable and worth taking seriously: clinical care praised, back office slammed - one commenter hit a $300-per-visit insurance-verification failure, another watched disability paperwork disappear six times. The practical takeaway isn't to avoid Talkiatry; it's to protect yourself on logistics: get your insurance eligibility confirmed in writing before the first visit, and keep copies of everything you send them.",
  },
};

// A minimal Snoo-style mark drawn inline (no external assets) - used to give
// the community section an unmistakable Reddit identity.
export function RedditMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#FF4500" />
      <g fill="#fff">
        <ellipse cx="20" cy="23.5" rx="10.5" ry="7" />
        <circle cx="8.8" cy="21" r="2.6" />
        <circle cx="31.2" cy="21" r="2.6" />
        <circle cx="26.5" cy="9.5" r="2.2" />
        <path d="M20.6 16.9l1.2-6.6 5.3 1.1-.4 1.6-3.8-.8-1 5z" />
      </g>
      <g fill="#FF4500">
        <circle cx="15.8" cy="22.3" r="1.7" />
        <circle cx="24.2" cy="22.3" r="1.7" />
      </g>
      <path d="M15.5 26.6c1.3 1.1 2.8 1.6 4.5 1.6s3.2-.5 4.5-1.6" stroke="#FF4500" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ───── Reddit thread carousel (battle pages) ─────
// One thread per scroll-snap card, styled like the Reddit post it excerpts:
// r/ identity line, title, body excerpt, top reply, vote/comment footer. On a
// two-provider page each card is tagged with the provider it's about. Cards
// keep to the first two excerpt paragraphs - the full threads live on each
// provider's review page, which the section links to.

function ThreadCard({
  thread,
  providerName,
  reviewHref,
}: {
  thread: RedditThread;
  providerName: string;
  reviewHref: string;
}) {
  return (
    <div className="flex w-[320px] shrink-0 snap-start flex-col rounded-xl border border-gray-200 bg-[#FCFCFC] p-4 sm:w-[350px]">
      {/* Identity line - nowrap with a truncating author so the provider tag
          never drops to a second row on long usernames */}
      <div className="mb-2 flex items-center gap-x-1.5 text-[12px]">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D93A00] text-[10px] font-bold text-white">
          r/
        </span>
        <span className="shrink-0 font-bold text-[#191919]">{thread.subreddit ?? "Reddit"}</span>
        <span className="text-gray-400">·</span>
        <span className="min-w-0 truncate text-gray-500">u/{thread.author}</span>
        {thread.age && (
          <>
            <span className="text-gray-400">·</span>
            <span className="shrink-0 text-gray-500">{thread.age}</span>
          </>
        )}
        <span className="ml-auto shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-500">
          about {providerName}
        </span>
      </div>

      {thread.topic && (
        <p className="mb-2 text-[11.5px] text-gray-500">
          <span className="font-semibold text-[#191919]">Topic:</span> {thread.topic}
        </p>
      )}

      {thread.title && (
        <p className="mb-1.5 text-[14px] font-bold leading-snug text-[#191919]">{thread.title}</p>
      )}

      {/* Long posts are capped with a "Read more" so one thread can't
          stretch the whole row (operator request, Nov 6, 2026). */}
      <ExpandableText>
        <div className="space-y-2">
          {thread.body.slice(0, 2).map((p, i) => (
            <p key={i} className="text-[13px] leading-relaxed text-gray-800">
              {p}
            </p>
          ))}
        </div>

        {thread.replies && thread.replies.length > 0 && (
          <div className="mt-3 border-l-2 border-gray-200 pl-3">
            <p className="text-[11.5px] font-semibold text-gray-500">u/{thread.replies[0].author}</p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-gray-700">{thread.replies[0].body}</p>
          </div>
        )}
      </ExpandableText>

      {thread.clinicianNote && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] leading-relaxed text-amber-900">
          {thread.clinicianNote}
        </p>
      )}
      {thread.safetyNote && (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] leading-relaxed text-amber-900">
          {thread.safetyNote}
        </p>
      )}

      {/* Footer - counts only when the screenshot captured them */}
      <div className="mt-auto flex items-center gap-4 pt-3 text-[12px] font-semibold text-gray-500">
        {typeof thread.upvotes === "number" && (
          <span className="flex items-center gap-1">
            <ArrowBigUp className="h-4 w-4 text-[#FF4500]" strokeWidth={2} />
            {thread.upvotes}
          </span>
        )}
        {typeof thread.commentCount === "number" && (
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" strokeWidth={2} />
            {thread.commentCount}
          </span>
        )}
        <span className="ml-auto flex items-center gap-3">
          {thread.url && (
            <a href={thread.url} target="_blank" rel="nofollow noopener" className="font-semibold text-gray-500 hover:underline">
              Source
            </a>
          )}
          <Link href={reviewHref} className="font-semibold text-[#0C4B75] hover:underline">
            Full thread in the {providerName} review
          </Link>
        </span>
      </div>
    </div>
  );
}

export function RedditThreadCarousel({
  providers,
  reviewHrefFor,
  title,
  intro,
}: {
  providers: { id: string; name: string }[];
  reviewHrefFor: (providerId: string) => string;
  /** Override the default "What Reddit says about X and Y" heading. */
  title?: string;
  /** Override the default one-line intro (e.g. with a methodology note). */
  intro?: React.ReactNode;
}) {
  const withData = providers.filter((p) => REDDIT_COMMUNITY_FEEDBACK[p.id]);
  if (withData.length === 0) return null;

  // Interleave the providers' threads so both brands appear within the first
  // couple of cards instead of one provider's whole list running first.
  const lists = withData.map((p) =>
    REDDIT_COMMUNITY_FEEDBACK[p.id].threads.map((t) => ({ provider: p, thread: t }))
  );
  const cards: { provider: { id: string; name: string }; thread: RedditThread }[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) {
    for (const l of lists) if (i < l.length) cards.push(l[i]);
  }
  const names = withData.map((p) => p.name).join(" and ");

  return (
    <div className="mb-14">
      <div className="mb-2 flex items-center gap-2.5">
        <RedditMark className="h-7 w-7 shrink-0" />
        <h2 className="text-[20px] font-bold text-[#191919]">{title ?? `What Reddit says about ${names}`}</h2>
      </div>
      {intro ? (
        <div className="mb-5 max-w-[720px] text-[16px] leading-relaxed sm:text-[14.5px] text-gray-700">{intro}</div>
      ) : (
        <p className="mb-5 max-w-[640px] text-[16px] leading-relaxed sm:text-[14.5px] text-gray-700">
          Excerpts from real public Reddit posts and comments - the strengths and the caveats, in
          users&rsquo; own words.
          {withData.length < providers.length &&
            " We only show providers with verified Reddit material, so not every contender appears here."}
        </p>
      )}

      <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
        {cards.map(({ provider, thread }, i) => (
          <ThreadCard
            key={i}
            thread={thread}
            providerName={provider.name}
            reviewHref={reviewHrefFor(provider.id)}
          />
        ))}
      </div>

      <p className="mt-3 text-[11.5px] leading-relaxed text-gray-400">
        Excerpts from public Reddit posts, lightly trimmed; vote and comment counts shown as
        captured at the time of review. Posts are individual experiences, and any weight-loss result
        mentioned is one person&rsquo;s and is not typical - results vary. Reddit is a trademark of
        Reddit, Inc. and is not affiliated with this site.
      </p>
    </div>
  );
}
