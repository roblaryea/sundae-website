# Sundae SEO, GEO, and Conversion Measurement

Date: 30 August 2026  
Owner: Website / SEO / GEO session

## Measurement stack

- Vercel Analytics: privacy-friendly traffic and Web Vitals overview.
- PostHog: consented page views, product-marketing interactions, and conversion funnels.
- Google Search Console: Google queries, pages, countries, devices, indexation, and sitemap status.
- Bing Webmaster Tools: Bing indexation and search performance; import the verified Search Console property where available.
- Manual GEO citation review: answer-system visibility and source selection.

Google Analytics is not required while Vercel Analytics and PostHog cover the agreed measurement jobs. Adding it without a distinct purpose would duplicate scripts, consent handling, and reporting.

## PostHog event contract

| Event | Meaning | Required properties | Conversion role |
| --- | --- | --- | --- |
| `$pageview` | Consented website page view | `$current_url` | Funnel entry |
| `cta_click` | Tracked navigation or CTA interaction | `event_label`, `destination`, page/location where supplied | Intent signal |
| `lead_form_started` | Visitor focused a real lead-form field for the first time | `cta_label`, `source_page` | Form engagement |
| `lead_form_submit_attempted` | Visitor pressed submit, before validation | `cta_label`, `source_page` | Submission intent |
| `lead_form_validation_failed` | Demo/contact form failed local validation | `cta_label`, `source_page`, `invalid_fields` | Friction |
| `lead_form_submitted` | Lead form accepted by the website API | `cta_label`, `source_page`, UTM fields where present | Primary conversion |
| `lead_form_submission_failed` | Lead form API submission failed | `cta_label`, `source_page` | Reliability |
| `diagnostic_started` | Operations diagnostic started | `locale`, resume state | Diagnostic entry |
| `diagnostic_step` | Diagnostic progressed | `locale`, step, total, dimension | Funnel depth |
| `diagnostic_lead_captured` | Diagnostic contact step completed | Non-PII funnel properties only | Contact step |
| `diagnostic_submitted` | Diagnostic answers submitted | Non-PII diagnostic properties | Core conversion |
| `diagnostic_report_shown` | Report rendered | `locale`, source, tier fit | Value reached |
| `diagnostic_lead_delivered` | Diagnostic outbox request acknowledged by the website API | `locale` | Accepted delivery proxy; not automatically sales-qualified |
| `diagnostic_cta_click` | Post-report CTA selected | CTA name and non-PII context | Sales intent |

No email address, phone number, personal name, company name, free-text message, or raw diagnostic answer should be sent to PostHog.

## Required PostHog insights

1. Website acquisition funnel: `$pageview` -> `cta_click` -> `lead_form_submitted`.
2. Diagnostic funnel: `diagnostic_started` -> `diagnostic_lead_captured` -> `diagnostic_submitted` -> `diagnostic_report_shown` -> `diagnostic_cta_click`.
3. Landing-page conversion table by entry URL and UTM campaign.
4. CTA performance by `event_label` and source page.
5. Form engagement and friction: started -> submit attempted -> submitted, plus invalid field and submission-failure rate.
6. Weekly unique visitors and qualified conversions, separated from total traffic.

## Search Console baseline

Capture the following after property verification and sitemap submission:

- total clicks and impressions for the previous 28 and 90 days;
- branded vs non-branded query groups;
- pages with impressions but low click-through rate;
- queries ranking in positions 4-20;
- indexed, excluded, crawled-not-indexed, and discovered-not-indexed URLs;
- Core Web Vitals status;
- sitemap discovered and indexed URL counts;
- country and device mix.

Do not set arbitrary ranking promises. The first verified export is the baseline.

## Initial baseline status — 31 August 2026

### Google Search Console

- Property: `https://www.sundae.io/` (verified).
- Sitemap: submitted and accepted; Google discovered 1,445 URLs.
- Performance report: still processing, with no query, page, click, or impression data available yet. Search Console reported its latest update approximately 6.5 hours before the check.
- Indexing and Core Web Vitals reports: still awaiting Google's first processing cycle.
- Baseline start date: 30 August 2026. Do not interpret the temporary zero-data state as zero organic visibility.

### PostHog

- Project: US Cloud project `332239`.
- Dashboard: [Sundae Website — SEO, GEO & Conversion](https://us.posthog.com/project/332239/dashboard/2048486).
- Website acquisition funnel, last 30 days: 62 unique `$pageview` entrants; 0 tracked `cta_click` or `lead_form_submitted` completions. The conversion events were newly deployed and had not accumulated yet.
- Diagnostic funnel, last 30 days: 1 `diagnostic_started`; 0 later-step completions.
- Current partial week: 155 total pageviews and 4 unique visitors; 0 lead-form or diagnostic lead conversions. Treat this partial week as directional only.
- CTA, form-friction, and landing-page conversion views currently have no post-deployment results. This is the expected initial state, not an instrumentation failure.

The dashboard contains all six required views:

1. Website acquisition funnel (`vRxuh8xi`).
2. Diagnostic funnel (`ZWfaXw3V`).
3. Landing-page conversion by entry URL and UTM campaign (`w5uzsSVL`).
4. CTA performance by label and source page (`Y22Viw1K`).
5. Form friction by invalid field and submission-failure rate (`T4a1P5bV`).
6. Weekly unique visitors and qualified conversions versus total traffic (`adZkZYzH`).

The first decision-grade comparison should be made after at least 14 complete days of post-deployment event collection. Search Console should be checked again once Google replaces the processing message with performance data.

## Follow-up baseline — 26 September 2026

This is the first decision-grade follow-up after the 30 August launch baseline. Search Console data was available through approximately 24 September; PostHog and Vercel Analytics were read on 26 September.

### Google Search Console

- Overall search performance: 54 clicks, 1.5K impressions, 3.6% click-through rate, and average position 10.4.
- The Search Console AI visibility report showed 192 generative-AI impressions across 45 pages. The leading pages were the homepage (81), careers (30), about (21), sign-in (12), and Watchtower (11).
- The submitted sitemap still contained 1,445 URLs. Of submitted URLs, 718 were indexed and 727 were not indexed: 370 discovered-not-indexed, 354 crawled-not-indexed, two duplicate URLs where Google selected another canonical, and one alternate page with a proper canonical.
- The excluded inventory was dominated by localized URLs. Representative Arabic, Spanish, Vietnamese, Japanese, Korean, Dutch, Polish, and French pages were present in the report. This is a crawl/indexing backlog across the 22-locale launch inventory, not evidence that priority English commercial pages are broadly broken.
- Live inspection confirmed that `/product/recovery`, `/diagnostic`, `/faq`, `/core`, `/getting-started`, and `/solutions/multi-location-groups` were indexed. All reported valid HTTPS and breadcrumb enhancement status.
- `/tools/labor-cost` was the one priority exception. Google's stored crawl from 29 May still declared `https://sundaetech.ai/tools/labor-cost` as canonical. Production now correctly declares `https://www.sundae.io/tools/labor-cost`; a fresh indexing request was accepted into Google's priority crawl queue on 26 September. Do not add another canonical change unless the new crawl still reports the old host.
- Representative localized pages (`/ar/about`, `/es/contact`, `/vi/tools/benchmark-readiness`, and `/ja/faq`) returned translated titles and H1s, self-referencing canonicals, and 39-42 internal links each. These samples do not support a thin-shell or missing-internal-link diagnosis.
- Commercial non-branded discovery has started but is still shallow. Early query themes include multi-location restaurant analytics, restaurant GDPR compliance, food-cost benchmarking, restaurant intelligence, restaurant data platforms, cloud-kitchen software, and restaurant efficiency tools. `restaurant profit recovery software` had not yet appeared as a query.

Interpretation: preserve the existing locale sitemap while Google completes the early crawl cycle. Monitor the submitted-only exclusion cohorts by locale and page type; prioritize content or sitemap changes only if the same cohorts remain stalled after another complete reporting cycle or live inspection exposes a current technical defect.

### PostHog and Vercel Analytics

- PostHog's acquisition funnel recorded 66 unique pageview entrants, two people reaching `cta_click` (3.03%), and no `lead_form_submitted` event. Median pageview-to-CTA time was 33m 32s.
- The diagnostic funnel, landing-page conversion view, and form-friction view had no matching completion or failure events.
- CTA results included one `book_demo_navbar` click from `/` and one from `/demo`. Older CTA rows without `source_page` remain visible, but the deployed centralized tracker currently adds `window.location.pathname`; do not patch this without a new event proving the property is still absent.
- Across the 90-day weekly trend, pageviews ranged from 255 to 1,390 while consented unique visitors ranged from 7 to 27; lead and diagnostic captures were zero throughout.
- Vercel Analytics reported 254 visitors and 454 pageviews for the latest seven-day view, with a 33% bounce rate. Google referred 27 visits, Bing three, ChatGPT three, and Yandex three.
- `/privacy` and `/terms` each showed approximately 148 Vercel visitors. Combined with the much smaller consented PostHog audience, this indicates material crawler or automated traffic. Vercel headline traffic and consent-gated PostHog people are not interchangeable measures.

Interpretation: the current evidence is consistent with low human volume and zero captured leads, not a demonstrated form-instrumentation failure. CTA and form events are consent-gated; the successful lead event fires only after the lead API returns success and contains no PII. Continue to use qualified completions, Search Console clicks, and per-page CTA movement as the decision metrics rather than raw Vercel visits.

### Search-discovery automation — 26 September 2026

- The production site publishes a public IndexNow verification key and submits the canonical priority route set after each merge to `main`, following a production-alias settling period.
- A scheduled GitHub workflow audits the live sitemap every Monday. It fails on duplicate, off-host, non-HTTPS, missing-priority, or incomplete-locale inventory.
- `npm run seo:sitemap-report` provides an on-demand locale and content-type inventory. `npm run seo:indexnow -- --dry-run` previews the URL submission without contacting IndexNow; `--all` is reserved for an intentional full-sitemap notification.
- The first authority article, `/blog/restaurant-benchmarking-methodology`, documents metric contracts, peer cohorts, normalization, privacy, confidence, and decision use. It is listed in `llms.txt` and links directly to the benchmarking product and benchmark-readiness tool.
- A monthly local heartbeat reviews Search Console, PostHog, Vercel Analytics, Core Web Vitals, priority canonical status, GEO citations, and crawler anomalies against this baseline. It stays quiet unless there is a meaningful change or required action.
- Bing Webmaster Tools account import remains an owner-authenticated portal step. Once imported, set `NEXT_PUBLIC_BING_SITE_VERIFICATION` only if Bing supplies a meta-verification token; the root metadata already supports it.

## Commercial outcome hierarchy

1. Qualified demo or working-session request.
2. Completed diagnostic with report shown.
3. High-intent CTA click from a product, solution, tool, or evidence page.
4. Return visit to a commercial page.
5. Non-branded organic impression and click.
6. AI answer mention or citation from a relevant operator question.

Traffic without one of these downstream signals is not the primary success measure.

## Authority programme

The website session owns canonical pages and evidence. The LinkedIn session owns distribution. The Prospect Intelligence session supplies anonymized market-language patterns, not automatic outreach.

Monthly authority actions:

- publish one cited operator evidence article;
- publish or materially improve one high-intent answer page;
- secure relevant company-profile consistency across LinkedIn, X, YouTube, software directories, partner pages, and industry listings;
- request links only where Sundae provides genuine source value, a tool, research, integration documentation, or a useful operator explanation;
- turn accepted podcasts, interviews, webinars, partner announcements, and event appearances into linked website evidence;
- avoid bulk directory submissions, paid link schemes, and unreviewed AI-generated guest posts.

## Reporting cadence

Weekly:

- production errors and form failures;
- organic landing pages and conversions;
- diagnostic and demo funnels;
- newly indexed or excluded priority URLs.

Monthly:

- Search Console query and page movements;
- non-branded qualified traffic;
- backlinks and referring domains that send relevant visitors;
- GEO question-set results and citations;
- content refresh and internal-link opportunities;
- conversion rate by intent cluster.

Quarterly:

- category-message consistency across the website and official profiles;
- content consolidation and pruning;
- structured-data validation;
- competitor and answer-system visibility review;
- roadmap re-prioritization based on qualified demand rather than raw traffic.

## Release acceptance criteria

- production canonical host is consistently `https://www.sundae.io`;
- `/product/recovery`, `/diagnostic`, `/faq`, `/core`, `/getting-started`, and all public tools are in the sitemap;
- untranslated article shells are excluded from the sitemap and use `noindex, follow`;
- Organization, WebSite, SoftwareApplication, Breadcrumb, Article, and FAQ schema render only where applicable;
- `llms.txt`, `robots.txt`, and `sitemap.xml` return HTTP 200;
- CTA and lead events fire only after consent and contain no PII;
- priority pages have distinct titles, descriptions, H1s, and one clear conversion path;
- Search Console property is verified and the production sitemap is submitted;
- the first Search Console and PostHog baselines are recorded.

## Corrected marketing baseline — 16 November 2026

The authenticated PostHog review found that the SEO dashboard included application/development traffic and public digital-card actions. Its six insights and dashboard filters now use production marketing paths only. This supersedes earlier mixed-project headline counts for future marketing comparisons; raw event history remains intact.

For 19 October–15 November 2026 (complete UTC days), the marketing site recorded 52 pageviews, 29 consented unique visitors, three CTA users and no accepted lead forms. The preceding 28 days recorded 74 pageviews, 29 visitors, two CTA users and no accepted lead forms. The most recent complete week recorded six visitors and no marketing CTA users. The first consistently scoped 14-day comparison is also recorded.

Full dates, 7/14/28-day comparisons, scope definitions, source limitations, dashboard corrections and follow-up work are in [PostHog marketing baseline — 16 November](POSTHOG_MARKETING_BASELINE_2026-11-16.md). Treat this as the current marketing baseline. The November 16 native-button tracking correction affects later CTA comparisons. Accepted forms and diagnostic contact steps are event proxies, not automatically qualified leads. Fresh Search Console verification remains separate and pending.

At 12:59 UTC on 16 November, the owner's normal-browser empty-form test on `/demo` delivered one form-start, one submit-attempt and one validation-failure event to production PostHog, with no accepted-form event recorded. Dashboard annotation `590814` identifies this as QA rather than customer demand; annotations do not exclude events automatically. See the baseline's controlled-verification section for timestamps and reporting treatment. Successful accepted-form delivery and the diagnostic funnel remain unverified; engagement/validation event delivery is now confirmed.

## Verified closeout — 16 November 2026

The later owner-authorised demo and diagnostic tests closed those live-delivery gaps: accepted events, the diagnostic acknowledgment and both recipient emails were verified. See [completion matrix](COMPLETION_MATRIX_2026-11-16.md) for exact times, release links, QA exclusions, production checks and remaining operational dependencies. Earlier pending statements describe the state at that earlier check, not the current state.

Fresh Google evidence is in [Search Console review](SEARCH_CONSOLE_REVIEW_2026-11-16.md), including complete 7/14/28-day comparisons ending 14 November, the 40 localized alias repairs, accepted sitemap/crawl requests and Google's resolved labor-calculator canonical. Keep these dates distinct from the PostHog baseline's complete UTC days through 15 November. Review the next weekly checkpoint on 23 November and a complete post-release fortnight at or after 30 November. The existing Monday automation remains active and reads both records.

## 18 November refinement measurement record

The release and validation authority remains `COMPLETION_MATRIX_2026-11-16.md`. Website PR245/main 25fcaa7 and PR246/main cf9b2a7 and pricing PR62/main 140def244 are published; finite public cross-site theme, locale and quote-return checks passed.

Use complete pre-release UTC periods: 11–17 November has 6 acquisition entrants / 0 CTA people / 0 accepted forms; 21 October–17 November has 27/3/0. These six saved event-contract insights are working definitions, not governed business measures or automatic sales qualification. Preserve production-host, private-booking, consent and QA boundaries. All six include `/results`; dashboard scope also includes the existing daypart tool. The exact internal `public_theme_retakes` campaign is excluded alongside `internal_qa`, retaining raw events.

Dashboard 2048486 in project 332239 retains its six insights and annotations 598545, 598559 and 598606. No new dashboard, subscription or scheduler was introduced. The consented public campaign handoff to canonical HTTPS pricing preserves quote/locale parameters and explicit target tags. Absence of earlier URL tags alone does not establish historical first-touch loss.

The existing Monday checkpoint is 23 November. Assess health and discovery then; it is an early checkpoint. Complete post-18 November UTC windows start 19 November: seven days through 25 November, fourteen through 2 December and 28 through 16 December. Corresponding scheduled decision reviews are 30 November, 7 December and 21 December, using finalized Search Console dates and complete analytics days. Keep the earlier 16 November release comparison separate.

Activation belongs to the existing content owner and approval process. The restart packet uses practical operator questions, native demo proof, one canonical tagged workflow destination and clear claim limits. Measure tagged workflow visits, useful CTA progression and accepted enquiries, then establish operator relevance separately. Repeated low traffic without meaningful distribution is not evidence that the form needs redesign.


## 19 November support-release measurement receipt

PR264–267 completed the Getting Started, Docs, Architecture, Integrations, 4D and FAQ refinements. In existing PostHog project `332239`, dashboard `2048486` retains its six saved insights. The read-only 19 November review confirmed all six include the six support routes and retain the `internal_qa` and `public_theme_retakes` exclusions. Release annotation `602780` records this support release at **19 November 2026 13:43:59 UTC**; its readback count is one. No new insight, query, dashboard or schedule was introduced.

Keep this release cohort separate from the 18 November refinement cohort and earlier baselines. Complete post-19 November UTC periods begin 20 November: seven days through 26 November, fourteen through 3 December and 28 through 17 December. Use finalized Search Console dates and the existing review cadence; an early checkpoint is not a complete post-release result. This receipt records release and measurement scope, not a business-uplift claim. Historical pending statements remain evidence of their earlier check.


## Priority search-entry safeguards — 19 November 2026

The existing Search Discovery workflow gains `scripts/check-search-entry-pages.mjs` alongside sitemap and pricing-catalogue health. It checks the homepage, restaurant-management, Restaurant365 comparison, Ask Sundae, task and logbook pages, plus the three commercial intent entries in Dutch and Arabic. It fails on a non-200/redirect response, an incorrect/multiple canonical, noindex/nofollow restrictions, missing/duplicate titles or H1s, absent descriptions, or malformed/missing structured-data JSON. Network concurrency is bounded at three with per-request timeouts. This does not certify Google's indexing decision, structured-data semantics, rich-result eligibility, field performance, rankings or AI citations.

The owner-supplied category and Restaurant365-alternative searches are added to the existing question set. Current Google indexing and selected-canonical inspection remain an account-portal follow-through; accepted sitemap and IndexNow submissions do not close that item. Bing Webmaster property import also remains a signed-in portal action unless a fresh confirmation is recorded. Do not infer ownership verification from IndexNow acceptance.

Release and public verification evidence must be recorded after review and passing checks; source implementation alone is not publication. Preserve the current PostHog dashboard, QA exclusions, release annotation and complete-period review windows.

## Verified Google access and page follow-through — 20 November 2026

Google ownership is now verified for the browser's business account `marketing@sundaetech.ai` on the existing `https://www.sundae.io/` property. Historical reports are accessible; earlier account-access pending statements describe their earlier check. The management page is indexed with Google's selected canonical matching the inspected URL. The Restaurant365 comparison is discovered but not yet indexed; Google accepted a priority crawl request. The management page's refresh request was also accepted. Keep queue acceptance distinct from processing completion or improved rank.

The [20 November follow-through](SEARCH_CONSOLE_REVIEW_2026-11-20.md) records the actual Google portal confirmation, PR276/277 deployment and public verification, and the completed Bing Webmaster import through the same business account. Bing's sitemap report shows Success, no errors/warnings and 1.6K discovered URLs; its initial reports may take up to 48 hours to process. Keep discovery separate from indexing and rankings. Earlier Bing-import pending statements describe their earlier check.

The subsequent Ask Sundae inspection is also complete: Google reports it indexed with the inspected canonical, successful/allowed smartphone crawling, and a stored 19 November crawl. Its refresh request was accepted after the later refinements. Review processing of the three accepted priority requests and the newly available Bing indexing/search/AI reports at the existing checkpoints. Keep the 16 November complete-period baseline and existing 23 November, 30 November, 7 December and 21 December reviews. No new scheduler, dashboard, paid activity or ranking promise was introduced.

The same follow-through extends the existing Search Discovery guard to 18 canonical buyer pages and 11 intentionally excluded utilities/previews, alongside the sitemap and catalogue checks. The access-request and connector-review utilities are kept available with `noindex`; the old chat-with-data alias resolves permanently to localized Ask Sundae while retaining queries. This is technical hygiene, not a whole-site authority, ranking or qualified-demand certification. Source and public release validation are recorded in the focused release receipt.

## 20 November follow-through: demand readback and reporting correction

Project 332239, dashboard 2048486, all six existing reports retained. The metric catalog was empty; these remain the existing operational event definitions, not governed business measures or automatically qualified leads. Complete UTC-day acquisition-funnel readback:

| Period | Consented pageview entrants | People progressing to CTA | Accepted forms in the ordered funnel |
| --- | ---: | ---: | ---: |
| 13–19 November | 5 | 0 | 0 |
| 6–12 November | 5 | 0 | 0 |
| 23 October–19 November | 23 | 2 | 0 |
| 25 September–22 October | 30 | 3 | 0 |

The existing weekly event report records 65 pageviews and no accepted forms, diagnostic contact steps or acknowledged diagnostic deliveries over 23 October–19 November. Do not add its weekly unique-visitor buckets to obtain a distinct 28-day audience: returning people can occur in multiple buckets. The acquisition-funnel entrant count above is the period-wide measure. The friction report contains the known earlier empty-form QA validation row; its raw `count: 0` / `aggregated_value: 1` shape is not evidence of a new genuine failure. Preserve the existing QA annotation and exclusions.

The newest complete week is unchanged at this small consented sample; the rolling 28-day audience is lower than its previous comparable period. These mixed-release periods do not establish the effect of the 18–20 November changes. Recent entrants also have not had a complete 14-day funnel window. Preserve the separate complete-window decision dates rather than claiming conversion or search uplift early.

The published product-walkthrough hub was missing from the exact marketing allowlist. Added only `/resources/product-walkthroughs` to all six saved insight definitions and dashboard scope, retaining supported locale prefixes, production host, existing QA exclusions, series, windows and visual settings. Readback verified the complete non-property definitions plus normalized AND-filter leaf sets; dashboard readback adds inherited nested AND groups, so raw structural equality is not claimed. Recomputed 23 October–19 November acquisition remains 23 / 2 / 0. Annotation **604809** records this reporting correction. Raw events were not deleted; no new dashboard, lead record or test email was created.

Receipts: `output/seo/followthrough-posthog-20261120.json` and `followthrough-reporting-scope-plan-20261120.json`, with exact dates, saved definitions and source links. Google now also confirms the Restaurant365 comparison indexed with the inspected canonical; see the [current portal review](SEARCH_CONSOLE_REVIEW_2026-11-20.md). Continue 23 November health/discovery and the existing 30 November, 7 December and 21 December finalized-period reviews.

## 30 November — measurement restored, demand uplift unproven

The [30 November review](WEEKLY_VISIBILITY_REVIEW_2026-11-30.md) supersedes the 23 November PostHog access gap with actual project 332239 / dashboard 2048486 reads. The six existing operational definitions, production marketing scope, QA exclusions and settings remain unchanged; the governed metric catalogue remains empty. Complete UTC 23–29 November records9 views / 4 distinct visitors / 2 CTA people / 0 accepted forms, versus134 / 7 / 2 / 1 for16–22 November. The rolling2–29 November period records162 / 19 / 4 / 1 versus59 / 29 / 3 / 0 for5 October–1 November. Do not add weekly uniques. Two anonymous people contribute126 of 162 rolling-month views; extra pageviews do not establish broader reach or causality. The single 20 November 11:46:35.610 UTC guided accepted event has unresolved QA/genuine provenance and sales qualification; retain the raw aggregate without calling it qualified demand or deleting/excluding inferred internal activity.

Separate first complete seven-day release cohorts are now recorded: post-18 November, 19–25 November, 117 views / 8 visitors / 4 CTA people / 1 unqualified form versus12–18 November, 31 / 7 / 0 / 0; post-20 November, 21–27 November, 20 / 3 / 3 / 0 versus14–20 November, 122 / 7 / 2 / 1. The rolling fortnight is also recorded, without treating release-day overlap or an immature 14-day funnel as a causal experiment. Preserve 7 December's complete 14-day/monthly review and 21 December's 28-day review, with finalized Google source dates kept distinct.

Latest-week consented non-QA Web Vitals delivery is present beyond the earlier tests: main 11 events / 3 people, pricing 1 event / 1 person. Metric samples are sparse and separate; no representative p75/CrUX outcome is certified. Continue scalar `utm_source=internal_qa` exclusion because performance URLs are sanitized. Google property access was authenticated, but browser controls disappeared before finalized comparisons, current indexing/CWV and Bing/AI reports could be read. The visible 29 August–28 November, 153-click / 7.53K-impression header is not a weekly baseline. Preserve the earlier verified Google/Bing states and source dates; current missing reports remain unavailable, not zero or unchanged. No resubmission or account reset was performed.

The review carries the existing content owner's approved 2 December reusable-checklist destination and a criteria/evidence handoff for publication/click readback. A LinkedIn-referring homepage visit is not proof of the tagged workflow campaign: no such consented campaign pageview was observed this week. No social publication, new approval, lead test, paid action, dashboard or timer was introduced. The existing Monday automation is the continuing cadence.

## Later 30 November — signed-in Google and Bing evidence recovered

The owner's existing in-app Google session became usable after reinitializing the installed browser runtime; Bing's existing Google sign-in also opened. This supersedes the earlier account-report limitation for the exact reports now captured in the [dated review's recovered-search section](WEEKLY_VISIBILITY_REVIEW_2026-11-30.md#later-30-november-signed-in-search-access-recovered). No Google Cloud credential, key, new grant, property or configuration was created. Google source-calendar periods end 28 November: 22–28 versus 15–21 November records 5 versus 9 clicks, 1,598 versus 406 impressions, 0.3% versus 2.2% CTR and position 7.2 versus 8.4. The 1–28 November versus 4–31 October comparison records 40 versus 41 clicks, 2,791 versus 2,013 impressions, 1.4% versus 2% CTR and position 8.0 versus 11.7. Google AI-feature impressions are 41 versus 66 weekly and 230 versus 219 monthly. Exposure and blended position improved over the month; clicks, CTR, measured visitors and qualified enquiries do not establish demand growth or release causality. Omitted queries and the retained monthly page-row 41/header 40 click discrepancy prevent forced cohort reconciliation; header totals remain the aggregate authority.

Google's 27 November all-known inventory is 761 indexed / 1,550 not indexed, separate from its successful 1,583-page sitemap read on 25 November. The three priority pages remain indexed with the inspected canonical and allowed successful crawling. Historical June canonical examples are legal/auth paths with correct current public metadata; no repeat submission was made. CrUX has insufficient 90-day usage for both device types. Bing now has a first observed baseline: selected 23–29 November week, daily observations through 28 November, 18 impressions / zero clicks; its broader report has 25 / zero with daily coverage starting 20 November. A complete matched historical/28-day Bing comparison is not established. Bing reports five citation events on 26 November to the French benchmarking-methodology article, within its labelled Microsoft Copilots and Partners scope; this is not unique-user, traffic or all-engine evidence. Its sitemap is successful with zero errors/warnings and a rounded 1.6K discovered URLs, last crawled 28 November.

Bing currently discloses three referring domains, including two owned aliases and ExploreTECH; prioritise relevant independent authority and useful existing buyer journeys. Current public readbacks of 36 warning/example receivers have no empty descriptions or missing-alt image attributes; French/Portuguese titles are 68/62 characters. Locale-length and historical scan warnings were retained without padding native copy or claiming crawler validation. The recovered raw matrices/portal reads and public readbacks remain in the existing durable checkpoint output. No further product code, lead test, account setting, social publication or timer changed. The existing Monday prompt now carries these actual results; 7 December is the complete-fortnight/monthly authority checkpoint and 21 December retains the 28-day cohorts. Social publication/click readback, accepted-form qualification and fresh responsive/theme/RTL acceptance remain separate.

## 28 December — exposure growth without demonstrated demand growth

The [28 December review](WEEKLY_VISIBILITY_REVIEW_2026-12-28.md) contains fresh authenticated Google/Bing and connected PostHog evidence. Google source-calendar 20–26 versus 13–19 December: clicks 4/9, impressions 5,004/4,278, CTR 0.1%/0.2%, position 6.2/6.9. Its 29 November–26 December versus 1–28 November comparison: 33/40 clicks, 16,800/2,791 impressions, 0.2%/1.4% CTR, position 6.9/8.0. Partial query cohorts and disclosed page/header discrepancies remain explicit; greater exposure is not qualified demand or release causality. Google AI features report 291/230 impressions and 6/6 clicks monthly, 74/91 impressions and 0/3 clicks weekly. Bing's current selected 3M view reports ten Microsoft Copilot/partner citation events across two disclosed localized articles, with five additional events on 7/16 December; this is not an all-engine audience measure.

Complete UTC PostHog 21–27 versus 14–20 December: views 10/19, distinct visitors 3/9, CTA people 1/2, accepted forms 0/0. The 30 November–27 December versus 2–29 November comparison: 58/162, 17/19, 5/4 and 0/1. Native period totals and saved acquisition funnels agree; daily unique buckets are not summed. Current-month form starts are one, with no attempts, failures, diagnostic starts or acknowledged deliveries. The historical accepted event remains unqualified. No tagged operator-workflow campaign pageview is recorded; approved scheduling is distinct from actual publication/click readback. All six saved definitions and settings remain unchanged; Data Catalog remains empty. The exact November release 28-day cohorts were read now and are recorded with their overlap, qualification and conversion-window limits rather than inventing a missed checkpoint.

Google all-known index coverage updated 25 December is 616 indexed / 1,564 not indexed, separate from its successful 1,583-page sitemap; the three priority URLs remain indexed with their inspected canonicals. CrUX is still too sparse. The public buyer/utility, deeper-resource and 191 handoff checks pass. The catalogue parity failure is isolated to three saved publication/verification metadata fields; commercial values match the active source. Its bounded metadata refresh passes six existing tests and the unchanged live check. Current main-site vitals delivery (52 events/15 people after scalar QA exclusion) is not representative p75. Fresh desktop dark/light and responsive German screenshots are bounded acceptance; Chrome auto-translated the Arabic main-site view, so native mobile/RTL acceptance stays open. Continue the same Monday schedule, with 4 January 2027 as the next monthly authority review. Preserve the previous dated evidence, publishing ownership and limits.
