# Weekly visibility review — 30 November 2026

## Decision and evidence boundary

The website's monitored search infrastructure remains healthy. PostHog access has returned, so this checkpoint contains fresh measurements rather than carrying forward the 23 November access gap. **There is no demonstrated increase in audience or qualified operator demand.** More pageviews in the rolling month came from a smaller audience, with most views concentrated in two anonymous people. The independently observed Crew translation defect is now corrected and live through [PR296](https://github.com/roblaryea/sundae-website/pull/296).

Use the existing [measurement authority](MEASUREMENT_AUTHORITY_AND_MONITORING_2026-08-30.md), [intent map](SEARCH_INTENT_AND_GEO_MAP_2026-08-30.md), [16 November marketing baseline](POSTHOG_MARKETING_BASELINE_2026-11-16.md) and [completion matrix](COMPLETION_MATRIX_2026-11-16.md). The initial public audit on 30 November used website main `d77f0988e3f49eadf1b070e586c727a1bc8a1e3e`; the later correction is live as `17dc753a3cd0d818e1111aa45d7e1f5d19dd4512`. This is a weekly review; the next monthly authority review is **7 December**, the first Monday of December.

## Fresh PostHog comparison

Source: project **332239**, dashboard [2048486](https://us.posthog.com/project/332239/dashboard/2048486). The six existing saved definitions were read individually. The governed metric catalogue was consulted and empty; these remain operational event measures, not governed business metrics or automatically qualified leads. Production marketing host/path scope, supported locales, test-account filtering and both existing URL QA exclusions remain intact. No saved report, filter, setting, annotation or event was changed.

All periods below use complete UTC calendar days: start midnight inclusive, next midnight exclusive. The first table uses the native acquisition funnel and whole-period distinct visitors, cross-checked against the event report's aggregated values. Weekly distinct buckets were not added. The ordered funnel retains its 14-day conversion window; recent entrants have not all completed that window. The 16 November CTA tracking correction affects historical click comparability.

| Complete UTC period | Pageviews | Distinct consented visitors / acquisition entrants | People reaching a CTA in the ordered funnel | Accepted forms |
| --- | ---: | ---: | ---: | ---: |
| 23–29 November | 9 | 4 | 2 | 0 |
| 16–22 November | 134 | 7 | 2 | 1 |
| 2–29 November | 162 | 19 | 4 | 1 |
| 5 October–1 November | 59 | 29 | 3 | 0 |
| 16–29 November, rolling fortnight | 143 | 9 | 4 | 1 |
| 2–15 November, preceding fortnight | 19 | 12 | 0 | 0 |

The latest week has three fewer measured visitors; the rolling month has ten fewer than its preceding period. The rolling fortnight overlaps the release day and is not a clean post-release experiment. Two anonymous people account for **87 and 39 of the 162 pageviews**; 86 and 18 of those respectively occurred on 19–21 November. This establishes concentration, not their identity or QA status. It is insufficient evidence of broader reach or SEO causality. The corrected 16 November baseline remains intact: 19 October–15 November had 52 views / 29 visitors / three CTA people / no accepted forms.

The single untagged accepted form was received **20 November, 11:46:35.610 UTC**, on `/demo`, surface `demo`, variant `guided`, event UUID `01a1f8c7-a2d2-71aa-af15-94f64cd577d5`. Author and reviewer found no retained exact earlier QA receipt. Its genuine-versus-QA provenance and sales qualification remain **unresolved**. It stays in the unchanged operational count and is not credited as a new qualified enquiry. No contact details were extracted, lead records created, emails sent or anonymous people excluded based on inference.

### CTA, form friction, diagnostic and page/source detail

- Latest week: two CTA events from two people: homepage pricing navigation and a product-walkthrough watch action. Neither is a measured enquiry. There were no recorded form starts, submit attempts, validation failures, accepted forms or diagnostic starts in that week.
- Rolling month: 15 CTA events / four people progressing through the acquisition funnel; six form-start events, two attempts, one validation failure, zero submission failures and one accepted form. The validation failure is the already documented 16 November empty-form QA event, not newly discovered buyer friction. Earlier form-start zeros also precede the newer instrumentation and should not be interpreted as unchanged behaviour.
- Diagnostic: three start events from two funnel entrants in the rolling month; zero contact captures, acknowledged deliveries or later ordered steps. Latest-week funnel results are empty, consistent with zero scoped start events, not an account-access failure.
- The existing saved page-conversion insight was executed with date overrides only, preserving both stored breakdown properties. Its returned results were aggregate 4→0 / 7→1 for the two weeks and 19→1 / 29→0 for the two months. The connector did not return per-page conversion rows; no page-level conversion winner is asserted.
- Latest-week pageviews: homepage three; About, Blog, Careers, Benchmarking, Product Walkthroughs and Why Sundae one each. The homepage fell from 34 to three views, and Demo from 15 to zero, against the previous week. These are traffic observations at a small, concentrated sample, not search-ranking changes.
- Latest week has one LinkedIn-referring **homepage** view and no consented pageview matching the `operator_workflows_2026q4` campaign. Neither the logbook nor task-management destination recorded a scoped pageview. This does not prove that the scheduled social posts failed to publish or received no clicks: native publication, clicks, consent and website measurement are different boundaries.
- Google-referring pageviews were zero versus seven across the two weeks and 14 versus 23 across the two months, counting observed `google.com` / `google.fr` referrers. Referrers are event-level, overlap across people and include self/direct navigation elsewhere; they are not Search Console clicks, first-touch acquisition or qualified-operator counts.

### Separate first seven-day release cohorts

| Release | First seven complete UTC days | Views / visitors / CTA people / forms | Matched preceding seven days | Views / visitors / CTA people / forms |
| --- | --- | --- | --- | --- |
| 18 November refinements | 19–25 November | 117 / 8 / 4 / 1 | 12–18 November | 31 / 7 / 0 / 0 |
| 20 November follow-through | 21–27 November | 20 / 3 / 3 / 0 | 14–20 November | 122 / 7 / 2 / 1 |

These overlapping releases are not isolated experiments, and the earlier accepted event remains unqualified. Seven complete traffic days do not give every entrant a mature 14-day conversion window. The 19 November support release, 23 November copy release and 26 November contact update are additional dates, not alternative attribution explanations established by this review. Keep the existing **7 December** fourteen-day and **21 December** twenty-eight-day decision reviews, using finalized Google dates separately.

## Google, Bing and AI-answer verification

Chrome successfully opened the existing `https://www.sundae.io/` Search Console performance property, authenticated as Robert. Its initial report showed **29 August–28 November**, 153 clicks, 7.53K rounded impressions, 2% CTR and average position 9.2, last updated three hours earlier. This three-month header is **not** a 7/28-day comparison or evidence that the releases increased discovery.

The browser controls disappeared from the exposed tools after opening the custom comparison dialog; the independent reviewer experienced the same interruption. The separate available Node runtime did not own the earlier browser bindings. Current Google finalized comparisons, query split, pages gaining/losing search visibility, positions 4–20, indexing/sitemaps, Core Web Vitals and AI-feature report could not be completed. The intended finalized windows were **22–28 vs 15–21 November**, and **1–28 November vs 4–31 October**. Fresh Bing indexing/search/AI reports were also unavailable. Connector discovery found no already connected replacement; no third-party service, new account or permission was installed to work around this.

Retain the [16 November Google baseline](SEARCH_CONSOLE_REVIEW_2026-11-16.md) with its original dates and the [20 November ownership, indexing and Bing-import confirmations](SEARCH_CONSOLE_REVIEW_2026-11-20.md). All three priority Google pages were previously confirmed indexed with the inspected canonical. No new inspection, resubmission, canonical change or indexing gain is claimed. Bing's earlier processing state is historical, not freshly confirmed. No all-engine citation, ranking or AI-answer improvement is established.

## Public technical health and performance collection

Fresh public checks pass for the existing **18 buyer pages and 11 intentionally excluded utilities/previews**. The live sitemap remains **1,583 unique URLs across 22 website locales**, with no inventory failures. Active database catalogue parity passes at `v1.8.2-policy-20261009`; source defaults are not used as commercial authority.

The deeper HTTP audit covers 22 main-site receivers, five main resources, two pricing pages and pricing robots/sitemap: **31/31 pass** status and applicable canonical, H1, description and JSON-LD parsing checks. Robots permits public crawling, both Google verification responses remain exact, `llms.txt` is available, and pricing advertises its sitemap. **191/191** permanent handoffs pass: 147 localized legacy aliases and 44 main-to-pricing routes, preserving their query and applicable language. The public IndexNow key returns 200 with its exact body. These checks establish availability and syntax, not structured-data semantics, indexing decisions or rankings. No manual search notification was submitted.

For **23–29 November**, consented production Web Vitals excluding scalar `utm_source=internal_qa` recorded **11 main-site events from three people**, carrying three LCP, five FCP, four INP and two CLS samples; pricing recorded **one event from one person**, carrying one LCP and one FCP. Main-site LCP values ranged **1,263–5,652 ms**; the largest observation was the blog index. Pricing's single LCP was about **1,275 ms**. Metrics are spread across events and their sample counts are not comparable. This tiny sample does not certify representative p75/CrUX or justify a speed/ranking claim. Retain the 20 November collection/delivery closure and monitor the blog's slower observation before selecting a bounded performance change.

## Independent buyer review and bounded correction

The reviewer read 11 current buyer/pricing pages and AR/DE Crew and People Intelligence, with healthy status/language/canonicals. The accepted signature, broad hospitality category, two Core/Crew families, Core breadth, payroll provider boundaries and Restaurant365 accounting distinction remain clear. A single fresh desktop dark homepage visual showed legible signature, wordmark, CTA and illustrative qualifier. Fresh mobile/light/RTL visual acceptance remains **unverified**; HTTP reads do not replace it.

The concrete new finding was a localized Crew role mismatch. German Finance and employee cards both displayed “Employees,” with an English employee paragraph. Source trace and fresh Dutch/Japanese HTTP confirmed the same index-merge defect: English/direct EN/AR/FR/ES have five role records, while the other 18 generated locale arrays had four. Their employee record occupied the Finance index; the fifth record fell back to English. Its introduction date is unknown.

[PR296](https://github.com/roblaryea/sundae-website/pull/296), exact source `9bababbc80bf1be19329220507b61f8e61adc671`, inserts each missing native Finance record using the existing qualified per-locale outcome, retains the employee record in its intended fifth position, translates six existing English title sets and refines the German employee statement. Only the generated Crew copy and an existing test file change. The regression fails before correction and passes afterward; 268 SEO checks, translation/i18n QA, focused lint and a full production build/runtime audit pass (109 traces, 50 runtime packages, zero advisories).

All eight current-head hosted checks and independent source/preview review passed before the designated publisher merged the exact cut as **`17dc753a3cd0d818e1111aa45d7e1f5d19dd4512`**, at **05:18:29 UTC**. Production deployment **8157770165** succeeded at **05:19:28 UTC**. Source-bound hosted-preview **22/22** and actual public **22/22** locale receivers pass all five role/outcome/metric associations, H1, language and production canonical; the reviewer's separate DE/NL/JA preview and public samples each pass **3/3**. Its initial receiver-harness false failures remain retained: earlier generic Employee mentions and Python/JavaScript Unicode word-boundary differences were corrected against the same captured HTML, without a product change or extra network retest. No fresh browser layout/interaction or full native-language certification is implied.

Exact-main [Search Discovery 46358706966](https://github.com/roblaryea/sundae-website/actions/runs/46358706966) passed after deployment, including sitemap, priority pages, active-catalogue checks and the existing Bing/IndexNow notification. That normal release notification is not a manual repeat submission or proof of index/ranking improvement. No additional submission was made.

## Three priorities and content/social handoff

1. **Turn the approved operator distribution into measurable visits.** The existing marketing packet still records approved/queued founder assets and native-scheduled company posts, not verified publication. Its owner should read back the 25 November logbook publication and native clicks before diagnosing the absent tagged workflow visits. Keep the approved **2 December 10:30 Dubai** reusable-checklist asset and its single destination: `https://www.sundae.io/restaurant-task-management?utm_source=linkedin&utm_medium=organic_social&utm_campaign=operator_workflows_2026q4&utm_content=reusable_checklist`. Preserve the demo-workspace disclosure and distinction between Crew workflow proof and customer outcomes. This is a criteria/evidence handoff, not a new copy brief or request to reapprove existing assets. No social post or outreach was sent.
2. **Use 7 December for the complete fortnight and monthly authority decisions.** Read finalized Google/Bing query/page/index/AI evidence when browser controls return; retain the actual PostHog measures and exact scopes now available. Review non-branded category opportunities, evidence freshness, internal links and competitor fit, then choose a bounded change supported by those findings. Keep 21 December for the separate 28-day cohorts. Do not change conversion flows because of four recent visitors.
3. **Keep conversion and quality decisions tied to real evidence.** Resolve the earlier guided accepted event's provenance through an existing receipt before counting qualified demand. Continue collecting consented performance samples and investigate the blog's slow observation if repeated or supported by a matched lab check. Retain the new role-alignment regression during future translations. The finite localization fix is delivered; broader visual, search and qualified-demand outcomes remain distinct.

## Operating record and dependencies

Raw dated receipts are retained in the durable dedicated worktree under `output/seo/checkpoint-20261130/`: complete PostHog query/readback and definitions, search-entry guard, sitemap, catalogue, deeper public resources and redirects. The independent review is under `/Users/robertlaryea/Documents/Dev/output/seo-independent-20261130/`; the separate correction receipts are under the durable `wt-website-crew-de-20261130/output/seo/crew-de-20261130/`. Earlier removed `/tmp` files are not represented as still available. Original failed regression evidence is retained alongside the passing correction.

The existing Monday automation was updated through the app with this checkpoint's actual measurements, browser-service limits, source qualification, public correction and 7/21 December follow-through. Readback confirms unchanged name, weekly schedule, target thread, active status and notification preference. No duplicate timer was created.

No paid activity, new dashboard, customer-story claim, production experiment setting, synthetic lead or email was introduced. Missing customer-story periods/baselines remain unchanged and are not requested again. The guided booking/diagnostic owner retains rollout settings; the observed guided event does not prove universal rollout. **No new owner approval is required.** Outstanding verification depends on restored browser controls, the existing content owner's publication/click readback, the accepted event's actual provenance and sufficient genuine traffic, not another round of website-design authorization.
