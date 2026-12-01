# Handoff — where we left off (2026-12-01)

Moved from a personal Mac (Claude Code) to the VA computer (GitHub Copilot). Everything needed is in this repo. Nothing lives in the old machine's AI memory any more.

## Status

```
/interrogate   ◐ copied from Matt, renamed only. NOT adapted yet
/spec          ○ not started
/explain-ticket○ not started
practice-app   ● ready. First ticket: PRAC-101 ("Log Work" wizard LWC)
```

## Next steps (in order)

1. **Answer the Copilot plugin question** (the action item at the top of `docs/framework-feedback.md`):
   - Can VA's Copilot install skills or plugins?
   - Can they come from a VA-internal repo?
   - Do they auto-update?
   - Where does Copilot look for repo skills?
2. **Adapt `/interrogate`.** The first gap: it **logs nothing**. Add a decision log that records every question, recommendation and answer as JSON under the ticket key, written after each round (§1). Then add, in this order:
   - 🚨 escalation flags (§3)
   - the wireframe + data-model/permissions pass (§8b)
   - Given/When/Then acceptance criteria (§13)
   - the user's question format (see `AGENTS.md`)
3. **Run `/interrogate` on PRAC-101** and log what felt wrong in `docs/framework-feedback.md`.
4. Then adapt `/spec`, then `/explain-ticket`.
5. **Publish** as an installable Copilot plugin only after steps 1–4 (§10).

## Open questions

- Do acceptance-criteria changes or removals after `/interrogate` need the architect's re-approval, or are only additions free (§13)?
- Should external dependencies (managed packages, npm libraries, static resources) use the 🧩 marker, and do they need 🚨 sign-off (§13)?

## Notes

- `reference/mattpocock-skills-1.3.1/` is an unmodified copy of Matt's `engineering` and `productivity` skills (shell scripts removed). Copy from here when adapting a skill. Matt's intended chain, for comparison: `/grill-with-docs → /to-spec → /to-tickets → /implement` or `/implement-spec`.
- Older entries in `framework-feedback.md` mention an `sf-org-audit` practice project. That was dropped on 2026-11-27 and isn't included.
