# Framework feedback: adapting the mattpocock skills for team use

## Action items for the user

- [ ] **Check whether GitHub Copilot at work can install skills as plugins** (added 2026-11-24). Goal: ship these as installable skills/plugins rather than files copied into each repo. Matt's README shows Copilot support: CLI `copilot plugin marketplace add <owner/repo>` + `copilot plugin install <plugin>@<marketplace>`, and in VS Code **Chat: Install Plugin From Source**. To confirm at VA: are Copilot plugins/marketplaces allowed by policy, can they come from a VA-internal repo, and do they auto-update?

Running notes from trying the mattpocock skills (grill-with-docs → grilling + domain-modeling) on the Salesforce retirement tool, which now lives in the `sf-org-audit/` subfolder as the practice project (split out 2026-11-27). The goal is to lift and shift this process for a more formal work project with a dev team. Each entry records the user's feedback and what it implies for the adapted version.

## Feedback log

### 1. Persist grilling Q&A as structured data, keyed by ticket (2026-11-24)

**Observed:** The grilling skill keeps questions, recommendations and answers only in the conversation. Nothing is written down unless someone asks. Here, decisions only reached a file (`docs/design-session.md`) after the user asked whether the session could be resumed.

**Feedback:** For team use, every question and answer should be saved as JSON nested under a ticket number, so the dev team can see what was asked, what was recommended and what was decided.

**Implication:** The adapted grilling skill should write each round to the ticket's file as it happens, not at the end. Possible shape (a draft, not yet agreed):

```json
{
  "ticket": "ABC-123",
  "rounds": [
    {
      "round": 1,
      "questions": [
        {
          "id": "Q4",
          "title": "Three origins",
          "question": "Should every finding carry exactly one Origin?",
          "recommendation": "Yes, with package components classed as Packaged.",
          "answer": "Yes, but rename Packaged to cover everything purchased.",
          "status": "decided",
          "decidedOn": "2026-11-23",
          "dependsOn": []
        }
      ]
    }
  ]
}
```

Open points for later: whether one ticket can span several grilling sessions, and where these files live (in the repo or in the ticketing system).

### 2. Users answer partially (2026-11-23 to 2026-11-24)

**Observed:** The user often answered one or two questions per message and commented on others without explicitly accepting them. The skill says nothing about partial answers.

**Implication:** The adapted skill should never treat silence as acceptance. It should carry unanswered questions forward and track their status (`open` / `decided`) in the persisted file (see #1).

### 3. Flag architecture decisions for SA/TA review (2026-11-24)

**Context:** The team includes junior developers. Some grilling questions are really system-wide architecture decisions that a junior developer shouldn't settle alone.

**Feedback:** The skill should show a clear warning when a question is an architecture decision that probably needs a Solutions Architect (SA) or Technical Architect (TA) to review it.

**Implication:**
- **Visual marker** directly under the question heading: `🚨 **Requires architecture sign-off**: <why>` for required review, `⚠️ **Borderline**: <why>` for "mention at the architecture sync". The wording is deliberately explicit so junior developers can't miss it. When a specific reviewer is obvious, add it in parentheses (e.g. `🚨 **Requires architecture sign-off** (Security / Privacy): <why>`).
- **Trigger criteria** (any one is enough): hard to reverse; affects multiple systems or teams; touches security, authentication, data handling (PII/PHI) or compliance; chooses a platform, framework or hosting model; sets a pattern others will copy; carries cost or licensing implications.
- **The developer's answer is provisional.** An escalated question can be answered, but it stays `pending-review` until an SA/TA signs off. Questions that depend on it should be flagged as resting on an unconfirmed decision.
- **Links to ADRs.** An escalated decision is a strong ADR candidate. When an SA/TA confirms one, the skill should offer to write the ADR.
- **In the JSON** (see #1), add something like:
  ```json
  "escalation": {
    "required": true,
    "reason": "Chooses hosting model; hard to reverse",
    "reviewerRole": "SA",
    "status": "pending-review",
    "reviewedBy": null,
    "reviewedOn": null
  }
  ```

**Retroactive check on this session:** Flagged: Q1 (form factor), Q9 (usage signals read record data and login history, which is personal data), Q11 (scope includes files, email logs and field history, which is data handling), Q12 (access to a production system). Borderline: Q5 (core domain model), Q14 (local HTML Report holding org details; sets the pattern for the web app). A first quick pass caught only Q1 and Q12, missing the two data-handling questions. Lesson: apply the criteria to each question one by one rather than by gut feel, ideally when the question is first asked.

**Reviewer roles (decided 2026-11-24):** The flag names one of three roles in parentheses: **SA** (cross-system design, integrations, platform choices), **TA** (technology, frameworks and code-level patterns within a system) or **Security / Privacy** (PII/PHI, authentication, access to production, compliance). If the skill can't tell which role applies, it writes just "Requires architecture sign-off" and the developer routes it.

### 4. Question format: each question visually distinct (2026-11-24)

**Observed:** In the grilling skill's ❓/➡️ format, the questions blurred together. That was hard to scan, especially once review callouts were added.

**Implication:** The team version uses this format for each question:

```markdown
## Q9 · Usage evidence
🚨 **Requires architecture sign-off** (Security / Privacy): reads record data and login history (personal data)

**Should the scan check whether things are actually used, and flag unused items as "Likely Unused"?**

Signals include when jobs last ran, how often fields are filled in, and login history.

> ✅ **Recommend: yes**, with the reasoning shown on each flag.
> *Provisional until reviewed.*

&nbsp;

---
```

Rules: one heading per question; the flag (if any) goes right under the heading; the question is a single bold line; context is one or two lines at most; the recommendation is always a ✅ blockquote; extra space before each divider.

### 5. Make the end of grilling explicit (2026-11-24)

**Observed:** The user had to ask "are we good with grilling? When does it stop?" The skill ends when every question is settled and the user confirms the summary. That happened, but it was never announced, and follow-up questions (reviewer roles, next step) blurred the boundary.

**Implication:** The team version should close with an unmistakable marker, e.g. `🏁 **Grilling complete**`, then state the ticket, the count of decisions, any items still `pending-review`, and the handoff (what happens next). Anything asked after that is labeled as a follow-up, not more grilling.

### 6. Prevent endless grilling (2026-11-24)

**Concern:** As written, grilling runs until the AI judges every branch has been explored. There's no hard limit, and the AI decides what counts as in scope. Developers, especially junior ones, could get stuck in a long chain of questions and not feel they're allowed to stop.

**Evidence from this session:** Grilling took 6 rounds over 20 questions, then follow-ups kept coming after it was effectively over (see #5).

**Decision (2026-11-24):** No guardrails. Developers answer every question; there are no caps, checkpoints, parking lot or early exit. I proposed those (scope fence, a "would it change the build?" test, progress line, checkpoint after ~5 rounds, deferred status, explicit stop), and the user rejected them in favour of completeness. Grilling ends only by the normal rule (every question answered and the summary confirmed), announced with the 🏁 marker from #5.

### 7. The skill chain isn't defined (2026-11-24)

**Observed:** After grilling, the user asked "what is the next part in the skill chain?" `grill-with-docs` doesn't name a next step; it stops at shared understanding. The proposed next step (drafting the Platform Catalog) came from a grilling decision (Q20), not from any skill. The installed skills don't form an explicit pipeline.

**Correction (same day):** There *is* a defined chain. Its skills are user-invoked only (`disable-model-invocation: true`), so they weren't visible to the agent. My first answer (research → writing-plans → …) mixed in skills from another plugin and was wrong. Matt's intended flow:

`/setup-matt-pocock-skills` (once per repo) → `/grill-with-docs` → `/to-spec` → `/to-tickets` → `/implement` (one ticket) or `/implement-spec` (the whole spec, parallel subagents, ends with `code-review`)

Also relevant: `/ask-matt` routes you to the right skill; `/wayfinder` handles work too big for one session; `/triage` handles incoming issues; `/to-questionnaire` turns a decision you can't make alone into a questionnaire for the one person who can (a fit for SA/TA sign-off, see #3).

**By design there's no single soup-to-nuts orchestrator.** The README rule: "A user-invoked skill may invoke model-invoked skills, but never another user-invoked one." A human moves the work from stage to stage on purpose. (`chief-of-staff` coordinates subagents toward a long-running goal, but it's marked in-progress.)

**Implication:** For junior developers, either (a) document the chain plus a "next: run `/to-spec`" line in each 🏁 summary, or (b) write a team orchestrator skill, which goes against Matt's design rule, so it's our call.

**Decision (2026-11-24):** (a) for now. Developers move work through the stages by hand; no full automation yet. Each 🏁 summary should name the next skill to run.

### 8. Two-phase workflow on VA Jira (2026-11-24)

**Context:** Work is tracked in VA Jira, which the team doesn't control. Matt's setup assumes you can choose the tracker and create labels; that won't hold here.

**Feedback: there are two distinct phases.**

**Phase 1: Planning / questioning.** Mostly architecture work by the user (SA) and a TA.
- Input: a **wireframe**, which helps translate the idea into questions and requirements. *Update 2026-11-27:* the wireframe arrives as **code** (an HTML/CSS dump, or even an LWC), not images. There's also a **requirements / context dump** to start from.
- Process: grilling, adapted to be driven by the wireframe.
- Output: a **spec and/or ADRs**, with each decision marked as needing architecture review or not.
- Everything gets loaded into a **Jira ticket** at the end.

**Phase 2: Dev handoff and implementation.** The dev team picks up with the spec already done and only implements.
- Needs a good **handoff** that gives developers the context: what was decided and *why*.

**Effect on earlier notes:**
- #3 (sign-off flags): the people grilling are now the architects, not junior developers. The flag now marks decisions that need the *other* architect's (TA's) review or a formal review, and it carries into the handoff so developers know which decisions are settled.
- #6 ("make them answer all the questions"): developers aren't grilled in Phase 2, so this applies to the architects in Phase 1.
- #7 (chain): Phase 1 ≈ grill-with-docs → to-spec (+ ADRs); Phase 2 ≈ to-tickets → implement. Matt's `/handoff` writes a context summary for the *next agent* to a temp folder; we need one for *human developers*, kept with the ticket.
- #1 (Q&A JSON under ticket): the ticket is now a VA Jira key.

### 8b. Skill split and process decisions (2026-11-27)

```
ARCHITECT / LEAD DEV                                       DEVELOPER
────────────────────                                       ─────────
/grill ──────────────────► /spec ──────────────────►  Jira ──► /explain-ticket ──► implement
 in: requirements dump       in: decision log         ticket    in: Jira ticket +
     + wireframe (usual)     out: spec (git)          (the       decision log
 out: decision log (git)          create/edit Jira    handoff)   out: walkthrough of the
      glossary updates            tickets                        ticket, decisions & why
      ADRs for 🚨 decisions
```

- **Grilling's output** = the decision log (saved after every round) + glossary updates + ADRs for 🚨 decisions. The spec is *not* a grilling output.
- **Spec skill** (separate, run next by the same architect/lead) = writes the spec from the decision log, then creates or edits the Jira tickets.
- **The handoff is the Jira ticket itself.** There's no separate handoff document. The developer runs an `/explain-ticket`-style skill that reads the ticket plus the linked decision log and walks them through what was decided and why.
- **Source of truth** = git (decision log, spec, ADRs); Jira holds the ticket and links back.
- **Wireframe** = optional but the normal case. If it's missing, the skill says so and asks for it.
- **Wireframe pass checks the data model:** every object and field shown in the wireframe is confirmed against the org's metadata (exists / new / needs change), and **permissions are confirmed** for each (who can see and edit: object access, field-level security, permission sets). New objects or fields are called out like new shared components.

### 9. No setup skill (2026-11-24)

**Decision:** Don't adapt `/setup-matt-pocock-skills`. VA Jira is fixed, so there's nothing to choose per repo. The tracker conventions (Jira, ticket key format, where Q&A/spec/ADRs go) are built straight into the team skills.

### 10. Distribute as installable skills, not repo files (2026-11-24)

**Preference:** Package the team skills so developers *install* them (e.g. as a Copilot plugin) rather than copying skill files into every repo. Depends on the Copilot action item at the top. Note: the team only has **GitHub Copilot**, not Claude Code, so the skills must work in Copilot's skill/plugin format.

### 11. Call out new shared components (2026-11-24)

**Feedback:** Whenever planning turns up something that needs a **new reusable piece**, flag it so it isn't built twice. Examples: a custom lookup LWC, an Apex utility function, a new selector class.

**Implication (proposed):**
- **Its own marker**, separate from the architecture sign-off flag, e.g. `🧩 **New shared component**: <name>, <what it does>`.
- **Check before flagging:** the skill first searches the codebase for something existing that does the job (or nearly does). The VA repo uses the legacy metadata `src/` format, not SFDX `force-app/`; don't hard-code either layout into the skill, let it discover the structure. If it finds one, the callout becomes "reuse / extend `<existing>`" instead.
- **Collected in one place:** the spec and the developer handoff each get a "New shared components" section, so the team sees the full list at once.
- **Built first:** when the spec is split into tickets, each new shared component becomes its own ticket that blocks the tickets that use it (fits Matt's "prefactor first" rule in `to-tickets`).
- **In the JSON:** `"newSharedComponent": { "name", "type": "LWC | Apex util | selector | service | …", "reuseCandidate": "<existing or null>" }`.
- **Expanded 2026-11-27: a building-blocks inventory.** Not just new *shared* components. For everything the ticket needs (selectors, services, triggers, controllers, LWCs, fields, permission sets), check what already exists and call out each piece as **reuse**, **extend** or **new**. E.g. "use the existing `CaseSelector.getById`".
- **Split between skills (decided 2026-11-27):** the full reuse / extend / new inventory belongs to `/spec`. `/interrogate` scans only for things that change *what* gets built or need sign-off: data model, permissions, and **missing mechanisms** (e.g. no trigger exists on Task).

### 12. Two hats: architect and lead dev (2026-11-27)

**Decision:** The two planning skills map to two roles.

```
/interrogate = ARCHITECT HAT                /spec = LEAD DEV HAT
────────────────────────────                ────────────────────
WHAT and WHY                                HOW
understand the requirement                  detailed technical design
architecture decisions, 🚨 flags            building-blocks inventory (reuse/extend/new, 🧩)
data model, permissions, missing mechanisms selectors, services, triggers, LWCs
ASKS QUESTIONS                              ALSO ASKS QUESTIONS
```

- **`/spec` is not Matt's `/to-spec`.** Matt's synthesises with no interview. Ours is a second interrogation, focused on technical detail, which then writes the spec and the Jira ticket(s).
- `/spec` questions that should have been caught earlier get flagged "missed by interrogate", as feedback for improving `/interrogate`.

### 13. Acceptance criteria are an output of /interrogate (2026-11-27)

**Decision:**
- **`/interrogate` owns AC creation.** AC are an output of interrogation, alongside the decision log.
- **Format: Given / When / Then.**
- **Business may supply initial AC as input.** `/interrogate` treats them as a starting point: rewrites them into Given/When/Then, checks that each is testable, and asks about vague or conflicting ones (e.g. "should be fast" → how fast?).
- Each AC records the decision (or business input) it came from, so `/explain-ticket` can say *why* it exists.
- **AC are a living artifact (decided 2026-11-27).** Every skill (`/spec`, `/explain-ticket`, implementation) checks and verifies the AC and may add or change them. `/spec` is no different.
- **Implication:** AC need a change history. Each AC records who created it (skill + phase), and every later change records which skill made it, when, and why. AC live in one place (the ticket folder in git) and are synced to Jira from there.
- **Open:** do changes or removals to AC *after* `/interrogate` need the architect's re-approval, or only additions are free?
- **Open:** should *external* dependencies (a new managed package, npm library, static resource) use the same marker, and do they also need 🚨 architecture sign-off?
