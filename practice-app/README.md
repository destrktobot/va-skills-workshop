# Practice app: Case Task Tracker (fictional)

A small, made-up Salesforce org that looks like typical VA work. It's not real data or a real VA system.

## How the org works today

```
Case (Stage__c)                Task (Task_Type__c, Outcome__c)
───────────────                ───────────────────────────────
Intake ──► Review ──► Decision ──► Closed
   │          │          │
   └── each stage has Tasks assigned to people or a queue
       when a Task is completed, either:
         • a follow-up Task is created, or
         • the Case moves to the next Stage   (CaseStageService)
```

Today, users create these Tasks by hand from the standard Task screen.

## What's in `src/` (the existing codebase)

| Path | What it is |
|---|---|
| `objects/Case.object` | Custom fields on Case: `Stage__c`, `Request_Type__c` |
| `objects/Activity.object` | Custom fields on Task: `Task_Type__c`, `Outcome__c` |
| `classes/CaseSelector.cls` | Queries Cases |
| `classes/TaskSelector.cls` | Queries open Tasks for a Case |
| `classes/CaseStageService.cls` | Moves a Case to its next Stage |
| `lwc/customLookup/` | Reusable lookup component already used in the org |
| `permissionsets/Case_Worker.permissionset` | What case workers can see and edit |

## Practice tickets

| Ticket | What it asks for |
|---|---|
| `tickets/PRAC-101/` | A wizard to log work on a Case and create the next Task |

Each ticket folder has `input/` (what you hand to `/grill`). Skill outputs get written next to it.
