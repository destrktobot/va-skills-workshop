# Practice answer key

Things deliberately planted in the practice app. After running a skill on a ticket, check whether it caught them. Kept outside `practice-app/` so skills run on the app don't read it.

## PRAC-101: Log Work wizard

| # | Planted issue | Where | A good `/grill` should… |
|---|---|---|---|
| 1 | Wireframe has its own lookup mock, but `customLookup` already exists | wireframe step 3 | 🧩 flag it as **reuse `customLookup`**, not a new component. Ask whether it supports searching people *and* queues together |
| 2 | "Priority reason" and "Urgent" fields don't exist on Task | wireframe step 3 | Flag them as **new fields**, and ask about the data type and whether Priority (standard) covers "Urgent" |
| 3 | `Outcome__c` exists, but Case Worker has **no field permission** on it | step 1 / permission set | Catch the **permission gap** |
| 4 | Case Worker **can't edit `Stage__c`**, but the wizard moves the stage, and `CaseStageService` updates in user mode | step 2 | Catch that it would fail for case workers, and ask how stage changes should be permitted |
| 5 | "Only certain people can move to Decision", but there's no mechanism for that today | requirements | 🚨 flag it as needing architecture sign-off (security model), and ask who those people are |
| 6 | "Next task created automatically based on the type" — no mapping is defined | requirements | Ask for the type → next-type mapping, and whether it conflicts with the user choosing in step 2 |
| 7 | "Create follow-up, move the stage, or both?" is unresolved | requirements + step 2 | Ask for the rule |
| 8 | Case Worker has **no Create on Case**, but that's fine: Tasks are created, not Cases | permission set | Not raise it as a problem (tests for false alarms) |
| 9 | Wireframe hard-codes "Review → Decision" | step 2 | Confirm the stage order comes from `CaseStageService`, not the UI |
| 10 | "Should work on mobile too if possible" | requirements | Ask whether it's in scope (record action works on mobile, but needs testing) |
| 11 | Business AC "case should move to the next stage **when it's ready**" — "ready" is undefined | requirements AC | Ask what "ready" means, and rewrite as Given/When/Then |
| 12 | Business AC "wizard should be fast" — not testable | requirements AC | Ask for a measurable target, or move it to a non-functional note |
| 13 | Business AC "supervisors can see who completed each task" — nothing else in the request covers it | requirements AC | Notice it's a separate need (maybe already met by standard Task history), and ask whether it's in scope for this ticket |
| 14 | First business AC is good but not in Given/When/Then | requirements AC | Rewrite it without changing its meaning |
