# Team skills workshop — agent guide

This repo is where we design AI skills for a VA Salesforce dev team, adapted from Matt Pocock's skills (MIT), and practise them on a fake app. Read `README.md` for the layout, then `docs/handoff.md` for where work left off.

## About the user

- Writes Apex professionally and works in Salesforce daily (SOQL, triggers/handlers, selectors, LWC, metadata, permission sets). Use Salesforce analogies; don't explain the platform.
- Acts as the architect (SA) on the VA team, which uses **GitHub Copilot only**: no Claude Code. Every skill must work in Copilot's skill/plugin format.

## Rules

- **Legacy metadata format.** The VA repo and `practice-app/` use `src/` (classes/, lwc/, objects/, …), **not** SFDX `force-app/`. Never assume or write `force-app/` paths. Skills should discover the layout rather than hard-code one.
- **Never read `docs/practice-answer-key.md` during a practice run.** It lists the issues planted in the practice app.
- **One skill at a time.** The loop: copy Matt's version from `reference/` into `skills/`, adapt it, run it on a practice ticket, and log what felt wrong.
- **Log process feedback.** When the user gives feedback about how a skill or the process works (not about the product being designed), add a dated entry to `docs/framework-feedback.md` (observed / feedback / implication). Working-style preferences go in the section below instead.
- **Keep Matt's attribution.** Every adapted skill keeps an `ORIGIN.md` naming the source file, version and every change. `LICENSE-mattpocock` stays in the repo.

## The decided flow (see `docs/framework-feedback.md` §7–13)

```
ARCHITECT / LEAD DEV                              DEVELOPER
/interrogate ──► /spec ──► Jira ticket ──► /explain-ticket ──► implement
 what & why       how        = handoff      walkthrough of
                                            decisions & why
```

- `/interrogate` (architect hat) produces a **decision log of every question and answer**, saved after every round as JSON under the ticket key, plus Given/When/Then acceptance criteria, glossary updates, and decision records for 🚨 decisions only.
- `/spec` (lead dev hat) is **not** Matt's `/to-spec`. It runs its own technical interview and a reuse/extend/new building-blocks inventory (🧩), then writes the spec and Jira ticket(s).
- Git is the source of truth. Jira holds the ticket and links back. There's no setup skill, because VA Jira conventions are built in.

## How to talk to the user (working-style preferences)

- Short, scannable replies: a one-line summary first, bullets, **bold** key words, no long paragraphs.
- Show flows and structures as small ASCII diagrams in code blocks.
- Ask at most **three questions** per message. Format each one as:
  - an `## Q<n> · <short title>` heading
  - a flag line if needed: `🚨 **Requires architecture sign-off**: <why>` or `⚠️ **Borderline**: <why>`
  - the question as one **bold** line, options as a short list, and context capped at one or two lines
  - the recommendation as `> ✅ **Recommend: ...**`
  - `---` between questions
- Re-ask unanswered questions as a compact table (`# | short question | recommendation`) and offer "yes to rest". Mark high-stakes items with ⚠️ so they aren't rubber-stamped.
