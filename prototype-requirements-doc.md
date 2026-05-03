## Problem Statement
- **What problem are we solving?** We believe independent candidates receive a generic campaign strategy and plan that neither respond to additional context they could provide about their campaign nor adapt to what's happening in their race and what's happening within their community when they finish onboarding.

### Why is this a problem?
- **Identified first principle** The product treats the candidate's strategy and plan as a one-shot output of onboarding rather than an evolving model of their campaign, so the only inputs that ever shape it are the fields collected before generation. There is no intake surface between onboarding and plan generation where a candidate could supply the texture of their actual race — budget, schedule, volunteer capacity (and the hourly availability of any volunteers they have), and where they currently stand — and no loop ingesting opponent activity, local news, or community signals afterward. The result is a plan built from a thin slice of inputs at a single moment, with no pathway to deepen as the candidate learns or adapt as the race changes.
---

### How do we know this is a problem?

- **Business impact:** We would expect to see a drop in **activation** — the percentage of onboarded candidates who complete at least one voter outreach action (door knock logged, phone bank session, text send, etc.) within 14 days of plan generation. Specifically, candidates who receive the generic, one-shot plan should activate at a meaningfully lower rate than a cohort whose plan reflected race-specific inputs (budget, schedule, volunteer hours, current standing). Secondary impact on **retention** (7-day return rate) as candidates whose plan doesn't match their reality stop coming back to execute against it.

- **Voice-of-customer signals:** We would expect to hear candidates describe the plan as misaligned with their actual race in three recurring ways across support tickets, NPS verbatims, churn surveys, and CSM calls:
  - *"The plan assumes I have a budget I don't have."* — Candidates saying they have a small budget, or no budget at all, and that the plan's recommended tactics (mailers, digital ads, paid canvassers) presuppose spend they can't make. The static plan treats budget as a fixed input rather than asking what they actually have to work with.
  - *"It doesn't account for my volunteers."* — Candidates saying they have a volunteer base (often 5–30 people for down-ballot races) that the plan ignores entirely. They expected the plan to tell them how to deploy those volunteers — door-knocking shifts, phone bank nights, lit drops — and instead got generic tactics that assume a solo candidate or paid staff.
  - *"This isn't a plan for *my* race."* — Candidates saying the plan doesn't reflect their office type (school board vs. city council vs. state house), their district's size or competitiveness, or the issues they're actually running on (e.g. zoning, school funding, public safety). They feel the plan was written for a generic candidate, not for them.

---
### Business Impact Summary
- November 2025 cycle (2025-08-12 → 2025-11-04): Win ICP candidates who completed onboarding activated to voter outreach within 14 days at [15.1](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)% on average — range [0](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)%–[26.7](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)% — across [174](https://app.amplitude.com/analytics/goodparty/chart/q09vrpi1) Win ICP onboarders; peak week [18](https://app.amplitude.com/analytics/goodparty/chart/q09vrpi1).
- April 2026 cycle (2026-01-13 → 2026-04-07): Win ICP candidates who completed onboarding activated to voter outreach within 14 days at [7.8](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv)% on average — range [1.6](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv)%–[12.9](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv)% — across [856](https://app.amplitude.com/analytics/goodparty/chart/cdgnjiod) Win ICP onboarders; peak week [121](https://app.amplitude.com/analytics/goodparty/chart/cdgnjiod).
- Retention from Onboarding Registration Completed back to /dashboard, November 2025 cycle: Week 0 [79.3](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)%, Week 1 [28.2](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)%, Week 2 [22.4](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)%.
- Retention from Onboarding Registration Completed back to /dashboard, April 2026 cycle: Week 0 [76.5](https://app.amplitude.com/analytics/goodparty/chart/808t3bih)%, Week 1 [14.3](https://app.amplitude.com/analytics/goodparty/chart/808t3bih)%, Week 2 [12.8](https://app.amplitude.com/analytics/goodparty/chart/808t3bih)%.
- Cycle-over-cycle, activation fell from [15.1](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)% (Nov 2025) to [7.8](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv)% (Apr 2026), and Week 1 retention fell from [28.2](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)% to [14.3](https://app.amplitude.com/analytics/goodparty/chart/808t3bih)%, even as Win ICP onboarding volume rose nearly 5x (from [174](https://app.amplitude.com/analytics/goodparty/chart/q09vrpi1) to [856](https://app.amplitude.com/analytics/goodparty/chart/cdgnjiod)) — consistent with the hypothesis that the one-shot generic plan does not scale with race specificity.
- Trailing 12-week reference (2026-02-02 → 2026-04-27): activation [10](https://app.amplitude.com/analytics/goodparty/chart/3z7dqvv1)% (range [6.5](https://app.amplitude.com/analytics/goodparty/chart/3z7dqvv1)%–[27.3](https://app.amplitude.com/analytics/goodparty/chart/3z7dqvv1)%); retention to /dashboard Week 0 [86.4](https://app.amplitude.com/analytics/goodparty/chart/owc6mfnp)%, Week 1 [22.7](https://app.amplitude.com/analytics/goodparty/chart/owc6mfnp)%, Week 2 [13.6](https://app.amplitude.com/analytics/goodparty/chart/owc6mfnp)%.
---
### Voice-of-Customer Summary
- Candidates describe the recommended plan as priced for a campaign they don't yet have — they're pre-fundraising, running on a small budget, and the tactics presuppose spend they can't make.[^1]
- Candidates describe themselves as the entire campaign — the plan assumes a staff bench (manager, paid canvassers) that left or never existed, and volunteers are deployed ad hoc by the candidate rather than directed by the plan.[^2]
- Candidates describe having to self-author the race-fit themselves — narrowing scope to what's actually relevant to a small local office because the plan doesn't reflect that specificity.[^3]

**Sources:**

[^1]: [Emily, candidate (Utah State Senate) — 2026-04-23](https://grain.com/share/highlight/g0djnSzPDMl8PnzAEf44lcwj3aVZXXCVxYpGw76O) · [Georgia, candidate (Athens-Clarke County Commission District 9) — 2026-04-21](https://grain.com/share/highlight/C77lR9WwYotj52U1nXAMfX37RpSdyx9NGiC9fVRF)
[^2]: [Genene, candidate (Oak Creek-Franklin school board) — 2026-02-03](https://grain.com/share/highlight/3WHw0LlbP394ypi3HELf5nX8mHBh7DqmzqP8Lu7b) · [Jan, candidate (Town of Merton supervisor) — 2026-03-19](https://grain.com/share/highlight/PjTkKTzt24jmAWxBKW81z4zEEBK45LHJLUxW8NqY)
[^3]: [Brenden, candidate (Ohio county commission write-in) — 2026-03-16](https://grain.com/share/highlight/NuY5o857rABbbPLIKOsJrJ8cbY9HXf9pbzLWS4pb)
---

## Combined Evidence Synthesis
### Summary
- Activation is low across both cycles and needs to rise: 15.1% in Nov 2025 ([chart](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)) and 7.8% in Apr 2026 ([chart](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv)), measured as Onboarding Registration Completed → any Voter Outreach event within 14 days for the Win ICP cohort.
- W1 retention is low across both cycles and needs to rise: 28.2% in Nov 2025 ([chart](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)) and 14.3% in Apr 2026 ([chart](https://app.amplitude.com/analytics/goodparty/chart/808t3bih)), measured as Onboarding Registration Completed → return to /dashboard in Week 1 for the Win ICP cohort.
- Candidates describe the recommended plan as priced for a campaign they don't yet have — they're pre-fundraising, running on a small budget, and the tactics presuppose spend they can't make.[^1]
- Candidates describe themselves as the entire campaign — the plan assumes a staff bench (manager, paid canvassers) that left or never existed, and volunteers are deployed ad hoc by the candidate rather than directed by the plan.[^2]
- Candidates describe having to self-author the race-fit themselves — narrowing scope to what's actually relevant to a small local office because the plan doesn't reflect that specificity.[^3]

**Sources:**

[^1]: [Emily, candidate (Utah State Senate) — 2026-04-23](https://grain.com/share/highlight/g0djnSzPDMl8PnzAEf44lcwj3aVZXXCVxYpGw76O) · [Georgia, candidate (Athens-Clarke County Commission District 9) — 2026-04-21](https://grain.com/share/highlight/C77lR9WwYotj52U1nXAMfX37RpSdyx9NGiC9fVRF)
[^2]: [Genene, candidate (Oak Creek-Franklin school board) — 2026-02-03](https://grain.com/share/highlight/3WHw0LlbP394ypi3HELf5nX8mHBh7DqmzqP8Lu7b) · [Jan, candidate (Town of Merton supervisor) — 2026-03-19](https://grain.com/share/highlight/PjTkKTzt24jmAWxBKW81z4zEEBK45LHJLUxW8NqY)
[^3]: [Brenden, candidate (Ohio county commission write-in) — 2026-03-16](https://grain.com/share/highlight/NuY5o857rABbbPLIKOsJrJ8cbY9HXf9pbzLWS4pb)
---
**Note:** The "New First Principle" section will be moved immediately under the "Proposed Solution" section later.
- **New First Principle:** A campaign plan and strategy are not produced once from onboarding; they are a living understanding of a specific race that must continuously keep up with what the candidate is doing — including what their resources are and how those resources change — and what the race is doing around them, including opponents, local press, endorsements, and community signal.
---
## Hypothesis
Continuously ingesting candidate-supplied resources (budget, schedule, volunteer capacity and hourly availability, current standing) and race-environment signal (opponents, local press, endorsements, community signal) after onboarding will make the campaign plan a living model of the candidate's race — continuously matching their actual resources to the race's evolving conditions — so candidates can solve the "plan goes stale the moment it's generated" problem, and 14-day activation and Week 1 retention will both rise meaningfully.
---
- **Solution Constraints:**
1. Must use Clerk for hosted authentication (sign-up and login).
2. Must use Peerly for text message delivery to voters.
3. Must use CallHub for robocall delivery.
4. Must use Ecanvasser for door-knocking result logging.
5. Must use L2 as the voter file source for voter records and audience segmentation; cannot introduce a parallel voter file source.
6. Must use Stripe checkout for domain registration & payments.
7. Must use BallotReady as the source of race/office metadata (race, election, district, office, election dates, filing periods); cannot introduce a parallel race-metadata source.
8. Must use HubSpot as the inbound CRM enrichment source for fields like primary/election results, verified-candidate flags, experience level, and viability rating; cannot introduce a parallel CRM enrichment source.
9. Must preserve the existing Free vs. Pro pricing tier structure (Free: campaign plan, website, content, AI assistant, outreach scheduling, polls, compliance; Pro: voter records and selected plan CTAs).
10. Must preserve the in-product Pro upgrade flow as the path to unlock Pro-gated capabilities.
11. Must preserve the Free-tier "Voter Data" upgrade upsell that replaces Voter Records on Free.
12. Must preserve the existing campaign plan surfaces: weekly view, full-plan view, prev/next week navigation, mark-complete/revert, and per-channel voter-contact logging against weekly goals.
13. Must be a web app only — no native iOS, Android, desktop, or CLI surfaces.
---
## Simple Solution

### Idea 1: Living Campaign State — Structured Intake Plus Recurring Delta Check-Ins

- **"What if ...?"** What if, immediately after onboarding, we collected the candidate's full operating context (available budget, hours per day, named volunteers with hours-per-day and channel preference, voter-contact progress, introduction status) as structured campaign state, and then — on a weekly cadence (and on the candidate's next return after any longer gap, e.g. 2.5 weeks) — asked "has X changed since last check-in?" for each tracked variable, only re-collecting an updated value when the candidate says yes (plus always asking how many voters were reached since last check-in), while passively ingesting race-environment signals via an LLM call, so that the plan continuously reflects reality instead of decaying into a static onboarding artifact?
- **Continuous Plan Fidelity:** "How might we ...?" How might we keep the campaign plan accurate to the candidate's real situation across the full campaign lifecycle?
    - **Input(s):**
        - Available budget as of now (initial structured intake, post-onboarding; this is the "starting budget" at intake time and is re-collected on each weekly check-in only when the candidate confirms it has changed).
        - Candidate's available hours per day (initial structured intake; modeled the same way as volunteers — one number per day for how many hours the candidate themselves can put in).
        - Volunteer roster — for each volunteer (volunteer 1, volunteer 2, …, volunteer N): name, available hours per day, and the channel(s) they want to work on (channel preference is one of "phone-bank", "door-knock", or "both") (initial structured intake).
        - Voter-contact progress to date — how many voters the candidate has already contacted (initial structured intake).
        - Introduction status — whether the candidate has introduced themselves to all voters yet (initial structured intake only, yes/no; not re-asked on weekly check-ins).
        - Cost constant — 1 text message costs $0.035 (system constant).
        - Cost constant — 1 robocall costs $0.045 (system constant).
        - Channel-reach mechanic — text messages reach the total count of voters with a cell phone, sourced from L2 voter data (system constant).
        - Channel-reach mechanic — robocalls reach the total count of voters with a landline, sourced from L2 voter data (system constant).
        - Channel-reach mechanic — door-knocking productivity rate of 20 doors knocked per hour per person (candidate + volunteers); every voter at a knocked door counts as "reached" because a pamphlet is left at the door; door addresses sourced from L2 voter data (system constant).
        - Channel-reach mechanic — phone-banking productivity rate of 20 calls placed per hour per person (candidate + volunteers); every voter counts as "reached" because a voicemail is left; target list = voters with cell phones AND landlines, sourced from L2 voter data (system constant).
        - Voter-contact-goal formula — voter contact goal = 5 × the win number (votes needed to win) (e.g., 1,000 votes to win → 5,000 voter-reaches needed; equivalent to reaching 1,000 unique voters 5 times each) (system constant).
        - Election date metadata sourced from BallotReady (system constant).
        - Planning window — the time span from today to the election date (system-derived).
        - Days remaining — count of days from today to the election date (system-derived).
        - Recommended-plan-cost formula — recommended mass-outreach plan cost = (L2 cell-phone-voter count) × 8 × $0.035 (i.e., the cost to send 8 text-message campaigns to all voters with cell phones) (system constant).
        - High-available-budget threshold — available budget is "high" when (L2 cell-phone-voter count × 8 × $0.035) < available budget (i.e., the candidate can fund at least 8 text-message campaigns to all voters with cell phones) (system constant).
        - Per-channel mass-outreach plan inputs: cost-per-channel for paid mass voter-contact (text-message campaign cost per send, robocall cost per dial) (initial structured intake, derived from the cost constants above).
        - Per-channel voter-contact targets: how many voters the candidate needs to reach via texts and robocalls as their share of the overall voter-contact goal, alongside the door-knock and volunteer-phonebank shares (initial structured intake).
        - Weekly delta prompt — voters reached since last check-in (a count of voters contacted/reached), optionally broken down by source (events attended, doors knocked, calls made, press secured) (weekly cadence; always asked).
        - Weekly delta prompt — "Has your available budget changed since last check-in?" (yes/no gate); if yes, ask for the candidate's current available budget (weekly cadence).
        - Weekly delta prompt — "Has your availability changed since last check-in?" (yes/no gate); if yes, ask for the candidate's updated hours-per-day (weekly cadence).
        - Weekly delta prompt — "Has your volunteer roster changed since last check-in?" (yes/no gate); if yes, ask for added or lost volunteers, each with name + hours per day + channel preference ("phone-bank", "door-knock", or "both") (weekly cadence).
        - Weekly delta prompt — "Has your voter-contact progress per channel changed since last check-in?" (yes/no gate); if yes, ask for updated voter-contact totals per channel (texts sent, robocalls dialed, doors knocked, volunteer calls made) (weekly cadence).
        - Race-environment signal — opponent activity (passive ingestion via an LLM call).
        - Race-environment signal — local press mentions (passive ingestion via an LLM call).
        - Race-environment signal — community/endorsement signals (passive ingestion via an LLM call).
        - Race-environment signal — public polling or proxy indicators (passive ingestion via an LLM call).
        - Race-environment signal — key date proximity (passive ingestion via an LLM call).
    - **Operation:**
        - Persist all of the above as a single evolving campaign-state record.
        - Run check-ins on a weekly cadence (at minimum once per week). If the candidate goes longer than a week without returning (e.g., 2.5 weeks pass), the next time they return they are asked the full set of delta prompts so the plan can catch up to current state.
        - On each check-in, walk through the "has X changed?" yes/no gates and only update the campaign-state fields the candidate marks as changed; always record voters-reached since last check-in even when nothing else changed.
        - Diff the new inputs against the prior state to produce a delta set.
        - Feed the delta set plus newly ingested race-environment signals (gathered via an LLM call) into a plan-reweighting routine.
        - Reweighting step (a): compute door-knock capacity as the sum of (hours per day × days remaining) across the candidate plus all volunteers whose channel preference is "door-knock" or "both", where "days remaining" is the count of days from today to the election date.
        - Reweighting step (a, continued): compute phone-bank capacity as the sum of (hours per day × days remaining) across the candidate plus all volunteers whose channel preference is "phone-bank" or "both".
        - Reweighting step (b): assign each volunteer to tactical work only on channels matching their declared channel preference (a "door-knock" volunteer is never assigned to phone-bank work and vice versa; a "both" volunteer is eligible for either, allocated where capacity is most needed). The candidate's own hours-per-day are allocatable to either channel.
        - Reweighting step (c): re-pace fundraising target against remaining time using available budget now versus the recommended mass-outreach plan cost; if available budget falls short, surface the gap as a fundraising goal.
        - Compute voter-contact goal = 5 × the win number; subtract voter-reaches already retired (voter-contact-progress intake plus weekly voters-reached deltas) to get the remaining voter-reach deficit.
        - Compute per-channel costs from the cost constants and reach mechanics: text-message-campaign cost = $0.035 × L2 cell-phone-voter count per send; robocall-campaign cost = $0.045 × L2 landline-voter count per dial.
        - Compute the recommended mass-outreach plan cost as (L2 cell-phone-voter count) × 8 × $0.035 — i.e., the cost to send 8 text-message campaigns to all voters with cell phones.
        - Compare the recommended mass-outreach plan cost against the candidate's currently available budget to determine how many of the 8 text-message campaigns the budget can actually fund this cycle.
        - For each funded mass-outreach campaign, credit voter-reaches equal to the full L2 cell-phone count (text) or L2 landline count (robocall) toward the overall voter-contact goal.
        - Compute door-knocking voter-reach capacity per cycle as door-knock capacity hours × 20 doors per hour per person; compute phone-banking voter-reach capacity per cycle as phone-bank capacity hours × 20 calls per hour per person; treat each door knocked and each call placed as one voter-reach toward the overall voter-contact goal.
        - Sum projected voter-reaches across all four channels (texts + robocalls + door-knocks + phone-bank calls) and compare against the remaining voter-reach deficit; if short, scale up the channels with available capacity; if over, scale down.
        - Re-run the channel-mix calculation each cycle so the plan adapts week-over-week to keep on pace with the voter-contact goal.
        - Mass-outreach decision rule — **no available budget** (available budget can't fund text or robocall campaigns): drop text and robocall task volume to ~zero, heavily weight the plan toward door-knocking (the candidate is expected to knock a lot of doors instead of reaching voters in mass through paid channels), AND add weekly fundraising-event tasks aimed at rebuilding available budget.
        - Mass-outreach decision rule — **high available budget** (where (L2 cell-phone-voter count × 8 × $0.035) < available budget, meaning the candidate can fund at least 8 text-message campaigns to all voters with cell phones): lean in on text and robocall task volume; pull back on door-knocking and volunteer-phonebanking — *unless* the candidate's own hours-per-day or volunteer availability is strong enough to support those in-person/volunteer tactics, in which case they remain in the mix.
        - Mass-outreach decision rule — available budget can't support the recommended mass-outreach cadence (8 text-message campaigns to all cell-phone voters): ADD fundraising-event tasks to the campaign plan so the candidate can grow their available budget toward the recommended cadence in future cycles.
        - Mass-outreach decision rule — no available budget, no volunteers, no time: stop generating tactic tasks the candidate can't execute, and instead surface tasks that push them to move one of the three variables (find budget via more fundraising, or find time via door-knocking blocks the candidate themselves can commit to) so future cycles have something to work with.
        - If introduction status (captured at intake) = "no", inject an introduction routine into the plan that front-loads intro-style touches at the start of the cycle (e.g., the first text and robocall in the cadence, and door-knock/phone-bank scripts framed as introductions); if introduction status at intake = "yes", run the standard plan with no intro-specific scheduling. Introduction status is set once at intake and is not re-evaluated on weekly check-ins.
        - Fundraising-goal routine — compute the **total fundraising goal** as (recommended mass-outreach plan cost) − (available budget as of now), so the goal reflects the gap to fully fund the recommended plan.
        - Fundraising-goal routine — compute weeks-remaining-until-election from BallotReady election-date metadata (days remaining ÷ 7).
        - Fundraising-goal routine — compute the **weekly fundraising target** as (total fundraising goal) ÷ (weeks remaining until election).
        - Fundraising-goal routine — re-run the total fundraising goal and weekly fundraising target each cycle so they reflect updated available budget and updated weeks remaining.
        - Election-date terminal condition — after the election date passes, stop running weekly check-ins, stop asking the candidate for context, and stop adapting the campaign plan. The campaign-state record freezes at its election-day value.
    - **Output(s):**
        - A campaign plan whose task assignments are matched to the candidate's hours per day and to named volunteers' hours per day, and only on channels each person wants to work on (phone-bank, door-knock, or both for volunteers; either for the candidate) — solves the stale-plan problem at the deployment layer because the people doing the work are no longer aggregated into an abstract headcount and are never assigned to work they didn't sign up for.
        - Budget pacing and fundraising targets that reflect the candidate's available budget as of now — solves the stale-plan problem at the budget layer because the plan never assumes money the candidate doesn't currently have available.
        - A door-knock-heavy plan plus weekly fundraising-event tasks when available budget can't fund any text or robocall campaigns — solves the stale-plan problem because the plan never proposes paid outreach the candidate fundamentally can't afford and instead defaults to the channel that doesn't require budget while actively trying to rebuild available budget.
        - An introductory text-message campaign + introductory robocall campaign + intro-framed door-knock/phone-bank scripts front-loaded at the start of the cycle whenever the candidate answered "no" to introduction status at intake — solves the stale-plan problem at the sequencing layer because the plan starts where the candidate actually is in voter awareness, not where it assumes they are.
        - Each text-message and robocall campaign task is sized in dollars (count × $0.035 or count × $0.045) and in voters reached (equal to the L2 cell-phone or landline count) — solves the stale-plan problem at the execution layer because the candidate sees both the cost and the reach impact of every paid campaign before committing.
        - Each door-knocking and phone-banking task is sized in voter-reaches based on (hours × people × 20) — solves the stale-plan problem because the plan never asks for more in-person work than the actual candidate-and-volunteer hours-per-day can produce.
        - A running ledger of voter-reaches against the 5 × win-number goal — solves the stale-plan problem because the candidate always knows how far they are from the contact target and what each cycle's plan is supposed to retire.
        - Mass-voter-outreach tasks (text-message campaigns, robocall campaigns) that scale up or down with the candidate's available budget and remaining per-channel contact targets — solves the stale-plan problem at the execution layer because the candidate is never asked to run paid outreach they can't fund.
        - Door-knock and volunteer-phonebank tasks that expand to cover the gap when paid channels pull back (or when time/volunteers are abundant) — solves the stale-plan problem by reallocating contact-target deficit onto channels the candidate actually has capacity for.
        - Fundraising-event tasks added to the plan whenever available budget falls short of the recommended mass-outreach cadence (8 text campaigns to all cell-phone voters) — solves the stale-plan problem by giving the candidate a concrete budget-growth path that unlocks the recommended mass-outreach mix in future cycles.
        - A **total fundraising goal** computed as (recommended mass-outreach plan cost) − (available budget as of now) — solves the stale-plan problem at the fundraising layer because the candidate sees a single number that represents the gap between the plan they want and the budget they currently have available.
        - A **weekly fundraising target** computed as (total fundraising goal) ÷ (weeks remaining until election from BallotReady) — solves the stale-plan problem because the candidate's fundraising work is paced against the actual time left in the cycle, not a guess.
        - Fundraising and candidate-time-finding tasks surfaced when available budget, volunteers, and time are all empty — solves the stale-plan problem by replacing unexecutable tactics with variable-unblocking tasks so the plan has something to work with next cycle.
        - A continuously-updated campaign-state record that absorbs both candidate-reported deltas and external signals (gathered via LLM ingestion of race-environment context) until the election date passes, at which point the plan stops adapting — solves the root Problem (plans going stale the moment onboarding ends) because the plan is no longer a one-time artifact and only freezes when there's nothing left to plan for.
- **Imagine this:** A candidate finishes onboarding and is immediately walked through a short, structured intake that captures their current available budget, their own available hours per day, named volunteers (with each volunteer's daily hours and channel preference — phone-bank, door-knock, or both), voter-contact progress, and introduction status. That snapshot becomes the campaign's living state, and they immediately see a clear "raise this much in total, this much per week" fundraising target — the gap between the recommended mass-outreach plan cost (8 text-message campaigns to all voters with cell phones) and the budget they have on hand, paced against the weeks remaining until election day. If their available budget can't fund any text or robocall campaigns, the plan tells them plainly: you'll be reaching voters by knocking a lot of doors, not by texts or robocalls — and weekly fundraising-event tasks land on the plan to help rebuild the budget. If at intake they said they hadn't introduced themselves yet, the plan front-loads intro-style touches at the start of the cycle; otherwise it skips that and runs the standard plan. From then on, on a weekly cadence (or whenever the candidate returns after a longer gap, e.g. 2.5 weeks), the system asks how many voters they reached since last check-in, and then walks through quick "has X changed?" yes/no gates — has your available budget changed, has your availability changed, has your volunteer roster changed, has your voter-contact progress changed — and only re-collects an updated value when the candidate says yes. Meanwhile the system passively ingests race-environment signals via an LLM call (opponent activity, local press mentions, community/endorsement signals, public polling or proxy indicators, key date proximity). Volunteers are only assigned to channels they signed up for, so a door-knock-only volunteer never gets phone-bank tasks and a phone-bank-only volunteer never gets door-knock tasks. Once the election date passes, the check-ins stop and the plan stops adapting — there's nothing left to plan for. Until then, the plan they see always reflects the campaign as it actually is today.
---
## Success Metrics:
- **[Business Outcome] 14-Day Activation Rate (Win ICP):** Share of Win ICP candidates who fire any Voter Outreach event (door-knock logged, phone-bank session, text send, robocall send) within 14 days of Onboarding Registration Completed. This is the primary Business Outcome the Hypothesis claims will rise; it is the same metric used to size the problem (7.8% in Apr 2026, 15.1% in Nov 2025).
  - Success Metric Target: >=20% sustained over a rolling 8-week window post-launch (a meaningful lift above both the Apr 2026 baseline of 7.8% and the Nov 2025 baseline of 15.1%) measured via the existing Amplitude funnel ([chart](https://app.amplitude.com/analytics/goodparty/chart/5lker8jv) / [chart](https://app.amplitude.com/analytics/goodparty/chart/l5r6buct)).
  - Kill Threshold: Rolling 8-week 14-day activation stays at or below the Apr 2026 baseline of 7.8% (no detectable lift) at >=200 Win ICP onboarders post-launch — the living-plan thesis did not move the activation needle and should be rolled back or rethought.

- **[Business Outcome] Week 1 Retention to /dashboard (Win ICP):** Share of Win ICP candidates who return to /dashboard during Week 1 after Onboarding Registration Completed. This is the second Business Outcome the Hypothesis explicitly names; baseline is 14.3% in Apr 2026 and 28.2% in Nov 2025.
  - Success Metric Target: >=30% Week 1 retention sustained over a rolling 8-week post-launch window measured via the existing Amplitude retention chart ([chart](https://app.amplitude.com/analytics/goodparty/chart/808t3bih) / [chart](https://app.amplitude.com/analytics/goodparty/chart/y0oe5aks)).
  - Kill Threshold: Rolling 8-week Week 1 retention stays at or below 15% at >=200 Win ICP onboarders post-launch — candidates are not coming back to engage with the living plan, indicating the weekly check-in cadence is not pulling them back.

- **[Product Outcome] Post-Onboarding Intake Completion Rate:** Share of Win ICP candidates who complete the full structured intake (budget, candidate hours/day, volunteer roster, voter-contact progress, introduction status) immediately after onboarding. This is an Input Metric leading to the activation/retention Business Outcomes — without intake completion, the plan cannot be personalized to real resources, so this gates whether the rest of the Hypothesis can take effect.
  - Success Metric Target: >=70% of Win ICP candidates who complete onboarding also complete the structured intake within the same session, measured over a rolling 4-week post-launch window via Amplitude. **Flag: requires instrumentation** — new events for `Intake Started` and `Intake Completed` (with field-level completion sub-events) must ship before launch.
  - Kill Threshold: <40% of Win ICP onboarders complete the intake in a rolling 4-week window — candidates will not even seed the living-plan model, so the Hypothesis cannot operate.

- **[Product Outcome] Weekly Check-In Completion Rate (Active Candidates):** Among Win ICP candidates whose election date has not passed and who have completed intake, the share completing at least one weekly delta check-in per 7-day window over the first 4 weeks. This is an Input Metric for the activation/retention Business Outcomes — the Hypothesis depends on the plan staying current via these check-ins, so depth/breadth/frequency of check-in adoption is the leading indicator that the living-plan loop is actually running.
  - Success Metric Target: >=50% of eligible Win ICP candidates complete >=3 of 4 weekly check-ins in their first 4 post-intake weeks, measured via Amplitude over a rolling 8-week post-launch window. **Flag: requires instrumentation** — new event `Weekly Check-In Completed` (with delta-fields-changed payload) must ship before launch.
  - Kill Threshold: <20% of eligible Win ICP candidates complete >=3 of 4 weekly check-ins, OR median check-ins-per-candidate in the first 4 weeks is <=1 — the living-plan loop is not actually living; it is a one-shot intake with extra steps.
---
## User Flow:

### Outputs (Working Backwards from JTBD):
- Output 1: Confirmation the structured intake is captured and the campaign-state record is seeded — gives the candidate proof their real situation now drives the plan.
- Output 2: An initial fundraising target (total + weekly) and a clear channel-mix verdict (free-outreach-heavy (door-knocking + phonebanking), balanced, or paid-outreach-heavy (mailers + digital + paid calls)) — tells the candidate what their race actually requires of them this week.
- Output 3: A multi-week dated campaign plan covering each Monday–Sunday week from now through election day, with every task carrying a date, an assignee, and (for in-person work) an hours estimate, sized to the candidate's hours, named volunteers' hours/channel preferences, available budget, and intro status — gives the candidate executable, scheduled tasks matched to who and what they actually have.
- Output 4: A weekly delta check-in prompt sequence (voters reached + yes/no gates for budget, availability, volunteers, voter-contact progress) — keeps the campaign-state record current without re-asking what hasn't changed.
- Output 5: A re-weighted plan reflecting the candidate's new deltas plus passively-ingested race-environment signal — gives the candidate a plan that adapts to their reality and the race around them.
- Output 6: A running ledger of voter-reaches against the 5x-win-number goal, with the remaining deficit and per-channel pacing — tells the candidate where they stand and what each cycle must retire.
- Output 7: A frozen final plan state once the election date passes — closes the loop so the candidate is no longer asked for context after the race ends.

### Inputs:
- Input 1: Candidate's available budget (as of today), own hours per day, named volunteer roster (name + hours/day + channel preference), voter-contact progress to date, and introduction status — seeds the living campaign-state record.
- Input 2: BallotReady election-date metadata + L2 voter counts (cell, landline, doors) + cost constants — combine with intake to compute fundraising target and channel-mix verdict.
- Input 3: System request to generate the full multi-week plan (now through election day) from current campaign state — triggers dated, assigned task generation against intake values.
- Input 4: Weekly check-in trigger (cadence elapsed or candidate returned after a longer gap) — initiates the delta prompt sequence.
- Input 5: Candidate's voters-reached count plus yes/no answers (and any updated values) for budget, availability, volunteer roster, and per-channel voter-contact progress — produces the delta set the reweighter consumes.
- Input 6: Passive LLM ingestion of opponent activity, local press, community/endorsement signal, polling proxies, and key-date proximity — supplies race-environment signal feeding the reweighter alongside candidate deltas.
- Input 7: Election-date passage — terminal signal that stops check-ins and freezes the campaign-state record.

### Happy Path:
#### Seed Campaign State:
- Input: Candidate provides available budget (as of today), own hours/day, named volunteers (with hours/day and channel preference), voter-contact progress, and introduction status immediately after onboarding.
- Output: System persists the structured intake as the seed of the living campaign-state record and confirms it back to the candidate.

#### Surface Fundraising Target & Channel Verdict:
- Input: System combines intake values with BallotReady election date, L2 voter counts, and cost constants.
- Output: Candidate sees a total + weekly fundraising target and a plain-language channel verdict (free-outreach-heavy (door-knocking + phonebanking), balanced, or paid-outreach-heavy (mailers + digital + paid calls)).

#### Generate First Cycle Plan:
- Input: System requests plan generation for every Monday–Sunday week from today through election day, applying intro-status front-loading, channel-preference assignment, budget gates, and daily-hours capacity.
- Output: Candidate receives a dated multi-week plan where every task carries a specific date and assignee: (a) 1 SMS/text blast per week and 1 robocall per week, both always assigned to the candidate, each scheduled only if available budget covers that week's send; (b) a one-time intro text campaign in week 1, added only if budget allows AND the candidate's intro-status flag says they haven't introduced themselves yet; (c) door-knocking and phone-banking sessions scheduled on any day, each sized in hours and drawn from the candidate's daily hours and each named volunteer's daily hours, assigned per declared channel preference (door-knock-only, phone-bank-only, or both); (d) fundraising blocks for the candidate, added in any week where the running fundraising target remains unmet, sized to close that week's gap toward the weekly fundraising target.

#### Trigger Weekly Check-In:
- Input: Cadence elapses (>=7 days) or candidate returns after a longer gap.
- Output: System opens the delta prompt sequence: voters-reached count, then yes/no gates for budget, availability, volunteers, and per-channel progress.

#### Capture Deltas:
- Input: Candidate provides voters-reached and answers each yes/no gate, supplying updated values only where they answered yes.
- Output: System diffs new values against prior state and produces the delta set for reweighting.

#### Reweight The Plan:
- Input: System feeds the delta set plus passively-ingested race-environment signal (opponents, press, community, polling proxies, key-date proximity) into the reweighter.
- Output: Candidate receives an updated plan with re-paced fundraising, re-allocated channel mix, re-assigned volunteer tasks, and an updated voter-reach ledger against the 5x-win-number goal.

#### Freeze On Election Day:
- Input: Election date passes.
- Output: System stops weekly check-ins, stops adapting the plan, and freezes the campaign-state record at its election-day value.
---
## User Stories:

### User Stories for candidate:
#### Seed Campaign State (Post-Onboarding Intake):
- **Submit available budget:** As a candidate I want to enter my available budget as of today so that the plan only proposes outreach I can actually fund.
- **Submit own hours/day (Mon-Sun):** As a candidate I want to enter how many hours I can put in on each day of the week (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday) so that the plan sizes my own workload to my real day-by-day availability.
- **Add named volunteers:** As a candidate I want to add each volunteer by name with their per-day-of-week hours (Monday through Sunday) and channel preference (door-knock, phone-bank, or both) so that the plan deploys real people to work they actually want to do on the days they are actually available.
- **Report voter-contact progress:** As a candidate I want to report how many voters I have already contacted so that the plan only schedules the reach I still owe.
- **Set introduction status:** As a candidate I want to declare whether I have introduced myself to voters yet so that the plan can front-load intro touches only when I still need them.
- **Confirm intake captured:** As a candidate I want to receive confirmation my intake was captured and seeded as my campaign state so that I trust my real situation now drives the plan.

#### Fundraising Target & Channel Verdict:
- **See total fundraising goal:** As a candidate I want to receive a total fundraising goal equal to the gap between the recommended mass-outreach plan cost and my available budget so that I know how much I need to raise to fund the plan I want.
- **See weekly fundraising target:** As a candidate I want to receive a weekly fundraising target paced against weeks remaining until election day so that I know what to raise each week to stay on pace.
- **See channel-mix verdict:** As a candidate I want to receive a plain-language channel verdict (free-outreach-heavy, balanced, or paid-outreach-heavy) so that I immediately understand what my race actually requires of me.
- **System computes verdict inputs:** As the system I want to combine intake values with BallotReady election date, L2 voter counts, and cost constants so that the fundraising target and channel verdict reflect the candidate's real race.

#### Multi-Week Dated Plan Generation:
- **See dated tasks with assignees:** As a candidate I want every task to carry a specific date and assignee (me or a named volunteer) so that I know exactly who is doing what and when.
- **Receive sized in-person tasks:** As a candidate I want each door-knock and phone-bank session to be sized in hours and drawn from my and my volunteers' Monday-Sunday daily availability so that the plan never asks for more time on any given day than we actually have that day.
- **Receive weekly text campaigns:** As a candidate I want one SMS campaign scheduled per week (only when budget covers that send) so that paid mass outreach happens only when I can fund it — except in week 1, where if the intro text campaign is scheduled it serves as the week's only text campaign (no second SMS send is added). *Tier-gate: Free candidates see a "lock" icon on this task; Pro candidates do not.*
- **Receive weekly robocall campaigns:** As a candidate I want one robocall campaign scheduled per week (only when budget covers that send) so that I reach landline voters at the cadence my budget supports. *Tier-gate: Free candidates see a "lock" icon on this task; Pro candidates do not.*
- **Receive intro campaign:** As a candidate I want a one-time intro text campaign added to week 1 (when budget allows AND I said I have not introduced myself) so that voters meet me before I ask for their vote — and when this is scheduled it replaces (not adds to) the regular weekly SMS campaign for week 1 so I never have two text campaigns in the same week.
- **Receive fundraising blocks:** As a candidate I want fundraising blocks added in any week where the running fundraising target remains unmet so that I close my budget gap on pace.
- **System renders blocks as plan tasks:** As the system I want every scheduled block — texting, robocall, intro text, door-knocking session, phone-banking session, and fundraising block — to be rendered as a campaign-plan "task" using the existing task component already present in product so that the plan reuses the task UI candidates already know rather than introducing new block types.
- **System assigns by preference:** As the system I want to assign each volunteer only to channels matching their declared preference so that no one is given work they did not sign up for.

#### Weekly Delta Check-In:
- **Receive check-in prompt:** As a candidate I want to be prompted for a weekly check-in on a minimum-7-day cadence — defaulting to re-fire every Monday, and otherwise surfacing on whatever day I next return if more than 7 days have passed since my last check-in — so that the plan stays current without me chasing it down and without ever re-prompting me sooner than 7 days.
- **Report voters reached:** As a candidate I want to enter the count of voters I reached since last check-in so that the running ledger always reflects my real progress.
- **Answer change gates:** As a candidate I want to answer yes/no for whether budget, availability, volunteer roster, and per-channel voter-contact progress have changed so that I am only re-asked for values that have actually moved.
- **Update only changed values:** As a candidate I want to supply updated values only on the gates I marked yes so that quick check-ins stay quick.
- **System diffs deltas:** As the system I want to diff new check-in values against prior state to produce a delta set so that the reweighter only acts on what actually changed.

#### Race-Environment Signal Ingestion:
- **System ingests race signal:** As the system I want to passively ingest opponent activity, local press mentions, community/endorsement signals, polling proxies, and key-date proximity via an LLM call so that the plan adapts to the race around the candidate without asking them to report it.

#### Plan Reweighting:
- **Receive reweighted plan:** As a candidate I want to receive an updated plan with re-paced fundraising, re-allocated channel mix, and re-assigned volunteer tasks after each check-in so that my plan reflects my reality and the race today.
- **See budget-driven channel shifts:** As a candidate I want the plan to drop paid-channel volume and lean into door-knocking (with weekly fundraising tasks added) when my budget cannot fund text or robocall campaigns so that I am never asked to run outreach I cannot afford.
- **See unblocking tasks when empty:** As a candidate I want the plan to surface fundraising and time-finding tasks when budget, volunteers, and time are all empty so that I have something executable that unblocks future cycles.

#### Election-Day Freeze:
- **Check-ins stop on election day:** As a candidate I want check-ins to stop once the election date passes so that I am not asked for context after the race ends.
- **System detects election passage:** As the system I want to detect election-date passage and stop running the weekly check-in cadence so that the campaign-state record cleanly closes at its election-day value.
---
## Design Paradigms:

### Paradigm 1: Wizard-Driven Intake With a Reweighting Review Step
- **MentalModel**: Intake and weekly check-ins are short, structured forms the candidate completes; the plan is a generated artifact the candidate reviews and accepts each cycle.
- **InteractionModel**: Candidate steps through a multi-step wizard (intake at week 0, delta check-in weekly), then lands on a "review changes" diff screen before the new plan replaces the prior one.
- **InterfacePatterns**: Multi-step wizard, progress stepper, yes/no toggle gates, before/after diff view, accept/reject confirmation, summary card.
- **InformationArchitecture**: Two clear modes — "fill the form" and "review the plan" — with the campaign-state record exposed as an editable settings page between cycles.
- **InteractionFlow**: Onboarding → intake wizard → plan generated → weekly: wizard fires → diff review → accept → updated plan.
- **ParadigmType**: Existing
- **Tradeoffs**: Optimizes for clarity, auditability, and confidence in what changed; sacrifices speed and feels heavyweight for candidates who only want to glance at the plan.
---