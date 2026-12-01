# PRAC-101: Log Work wizard on Case

*(Context dump as received from the business. Intentionally a bit messy, like real ones.)*

Case workers want a faster way to finish their task and set up the next one. Right now they close the task on the standard screen, then go back to the case and make a new task by hand, and half the time they forget to move the case forward.

What they asked for:
- A "Log Work" button on the Case page that opens a wizard
- Step 1: pick which of my open tasks on this case I'm finishing, and say what the outcome was
- Step 2: decide what happens next: either create a follow-up task, or move the case to the next stage (or both?)
- Step 3: if there's a follow-up task, pick who it goes to (a person or the team queue), the due date, and a priority reason if it's urgent
- The next task should be created automatically based on the type, so people don't have to think about it
- Supervisors said only certain people should be able to move a case to Decision
- Should work on mobile too if possible

Acceptance criteria from the business:
- Case worker can close their task and create the next one without leaving the case
- The case should move to the next stage when it's ready
- The wizard should be fast
- Supervisors can see who completed each task

Designer sent a wireframe as an LWC (see `wireframe/`). It's a mock: nothing is wired up.
