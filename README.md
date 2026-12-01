# Team skills workshop

Designing AI skills for a Salesforce team (VA work, GitHub Copilot), adapted from [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT), and practising them on a fake app.

```
skills/
├── skills/           ← OUR SKILLS (one folder per skill, each with a SKILL.md)
├── practice-app/     ← A fake Salesforce codebase to practise the skills on
│   ├── src/          ← "existing org" code, legacy metadata src/ format (like VA)
│   └── tickets/      ← one folder per practice ticket: input/ + skill outputs
├── reference/        ← unmodified copy of Matt's skills to adapt from
├── AGENTS.md         ← rules + working style for AI assistants (read first)
└── docs/
    ├── handoff.md              ← where we left off + next steps
    └── framework-feedback.md   ← requirements and lessons for our skills
```

## The loop

```
pick a skill ──► copy Matt's version into skills/ ──► adapt it
      ▲                                                  │
      │                                                  ▼
 note what felt wrong ◄──── run it on a practice ticket ◄┘
 in framework-feedback.md
```

## Planned skills

| Skill | Who runs it | In | Out |
|---|---|---|---|
| `/interrogate` | Architect hat: **what & why** | ticket `input/` (requirements, optional business AC, wireframe) | decision log, acceptance criteria (Given/When/Then), glossary updates, ADRs (not a spec) |
| `/spec` | Lead dev hat: **how** (also asks questions) | decision log + codebase | spec with building-blocks inventory, Jira ticket(s) |
| `/explain-ticket` | Developer | Jira ticket + decision log | walkthrough of what was decided and why |
