# Simulation architecture

This release is a two-generation novella. The calendar counts quarters from January 2025. Negative indices identify memories only. The player sees one uninterrupted timeline from Lia to either child.

## Boundaries

| Directory | Responsibility |
| --- | --- |
| src/engine/world.js | Calendar, occupations, activity counts, wages, costs, independent milestones |
| src/engine/events.js | Ordered event definitions, image and icon keys, numerical effects |
| src/engine/game.js | Pure state transitions, hidden variables, save validation and inheritance |
| src/content/en | Narrative, observations, units, names and interface text |
| src/ui | DOM, actions, illustrations, accessibility and layout |
| src/platform | Local storage, downloads, sound and preferences |
| scripts | Single-file packaging and desktop integration |

The engine runs in Node with no DOM or framework. A campaign starts with one random seed. Once created, each transition depends only on the incoming state and the action. The view renders the result. Only the controller persists it. The packaged game makes no network calls.

## A quarter

1. A story quarter starts in the choose phase. A single decision applies an immediate effect, records the event and choice IDs, and changes the phase to resolved. Missing decisions block advancement. Players can revise their weekly plan before advancing.
2. A tick settles a quarter at the prevailing rates, then applies practice, fatigue and time with family. A weekday represents thirteen recurring blocks. Rates are quoted per quarter per weekly block. Debt adds interest. Bonds affect legacies, talent affects learning, and health affects time in the final chapter.
3. Move the clock, update people's independent lives, resolve delayed consequences and record signs. The economy only reads the date. The story uses fictional conditions for Florence. It makes no forecast of actual events.
4. A quiet quarter allows an immediate tick or a loop of identical ticks. The loop stops on a decision, a fresh warning or death. A lapse records the number of quarters and the net change in cash. The later years have bounded endings so both arcs can finish without grinding.
5. At death, archive the complete first state on succession. A child starts with their own career, sibling bond, seed-dependent aptitude, savings and share of any positive estate. The second death closes the novella. There is no generated third generation.

## Extension guide

- Add a stable event ID in the appropriate chapter, supply icons and effects, and give it an English category, title, prompt and matching pairs of response and memory. Chapters currently use groups of four. Change the scheduler and terminal window together for longer acts. Keep conditionals on earlier choices or engine selectors. Never reorder shipped decision IDs.
- Add a locale alongside en and change the export in src/content/index.js. Preserve keys and ordering, adapt names, date and money functions, HTML language, fonts and dialog accessibility labels. Log entries use IDs so old saves can display in a new language.
- For new rules, add a pure transition or query and a small regression case. Preserve the one-way world dependency. Expose symptoms and consequences, never numeric health, danger, talent or bond levels.
- Save schema 1 is JSON. Validate untrusted imports in restore before rendering. Add migrations there before changing meanings or removing fields. Autosaves are browser-local and may be path-specific. A failed load locks writes until a confirmed import or restart. Back up with Export save before replacing the file.
- Run the small Node suite at release time. Use one Chromium journey when changing rendering, the save path or navigation. Check 1280 × 720 with normal text and a wider desktop. Keep generated archives, test screenshots and the original art study outside the source tree.
