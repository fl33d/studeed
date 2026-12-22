# studeed — design history
> **Current direction — 22 December 2026:** `fleed.app` is the approved visual reference for the fleed ecosystem. Leave it unchanged. For studeed, carry across its restraint, hierarchy, spacing, neutral surfaces, quiet borders and direct controls. Keep the learning structure and sage progress feedback specific to studeed. Do not copy the portal layout, use the Hamood portfolio cursor, or add grid/ambient effects, glass surfaces or motion by default. This note supersedes the earlier Hamood-as-global-reference direction below; the remaining material is retained as design history, not current instruction.


## Brief and non-negotiables

Treat the approved live `hamood.uk` as the visual source of truth. Do not edit that site. Translate its signature into Studeed: ink-black canvas, editorial Instrument Serif display type, Instrument Sans interface type, restrained monospace metadata, a fine grid/ambient light, deliberate spacing, crisp content surfaces, functional frosted glass, and the small morphing star-state marker.

This is not a generic dashboard, a light SaaS reskin, or a Sparx clone. Sparx informs learning flow only: structured paths, focused tasks, progressive hints, retries and explicit completion. Studeed remains a guided learning workspace.

## Drafts reviewed before implementation

### Draft A — Paper library
A bright editorial library with serif headlines and cards. Clear for reading, but breaks the visual continuity with Hamood.uk and makes practice feel like browsing a catalogue. Rejected.

### Draft B — Focus cockpit
A near-fullscreen question at launch, minimal persistent navigation and a large answer field. Great for Live Study, but hides subject discovery, resources, recall and saved progress. Rejected as the whole product; retain as the visual behaviour of focused sessions.

### Draft C — Dashboard grid
A conventional overview with many metric cards, widgets and quick links. Easy to scan but visually generic, noisy, and overweights progress numbers. Rejected.

### Draft D — Ink study room (selected)
A calm editorial learning workspace. Desktop gets a slim left navigation rail; mobile gets a compact floating glass navigation dock. The home view gives one obvious Maths action, the four-unit path, truthful subject availability and a small amount of local progress. Practice, recall, resources and Live Study each have their own task-specific composition. Glass stays on navigation and transient layers; learning content remains crisp.

## Critique before build

- Do not make every surface a card; use negative space and hairlines to establish hierarchy.
- Avoid small uppercase copy for anything the learner must read. Mono is only for short IDs and metadata.
- Keep one primary action per view. Secondary actions should be visually quieter.
- Preserve the sage accent only for meaningful learning outcomes and progress; slate is neutral focus/selection.
- A flashcard's rating actions must remain visible; the answer should not be hidden behind a decorative flip.
- The mobile nav must remain reachable without covering answer fields or the session report.
- Keep the practice prompt and answer field dominant; hint and worked explanation are progressive support.
- No streaks, leaderboards, confetti, fake mastery scores, invented activity, or false claims about available subjects.
- The star is not a logo. The signature star is used only as a restrained selected-state indicator.

## Protected behaviour and data

- Preserve the existing 35-question bank, IDs, accepted answers, answer checking, one-retry flow, hints, worked solutions and common-mistake notes.
- Preserve the 16-card Maths Foundations deck and recall state.
- Preserve Exam Prep content, all answer reveals and local checklist behaviour.
- Preserve Live Study start, resume, answer/working autosave, confidence, hint, feedback and session report.
- Preserve the optional Study Coach's explicit submit action and same-origin Worker route. Never send as the learner types.
- Preserve local storage keys and schemas: `studeed-progress`, `studeed-flashcards`, `studeed-exam-prep-v1`, `studeed-live-session-v1`.
- No account system, analytics, cross-device sync, new database, paid service, DNS or Worker binding changes.
- Keep school name and personally identifying school details out of public copy.
- Keep `main.js` generated from `src/main.ts`; do not change the question bank or answer validation in a visual pass.

## Implementation review cycles

### Cycle 1 — visual system and shell
Implement the chosen ink direction, typography, background grid, desktop rail, context bar, mobile glass nav, and responsive content frame. Check 320/390/768/1024/1440 widths.

### Cycle 2 — learning surfaces
Review overview, unit path, subject library, practice, flashcards, resources, Live Study and Study Coach individually. Make the prompt and learning task visually dominant. Ensure all controls have hover, pressed, focus, selected, disabled and feedback states.

### Cycle 3 — interaction and motion
Add restrained transitions for view changes, nav state, cards, answer selection, hint/feedback reveal, progress updates, flashcard reveal and touch feedback. Respect reduced motion and reduced transparency. No constant attention-seeking animation.

### Cycle 4 — critique and final corrections
Use actual browser screenshots at 320, 375, 390, 768, 1024, 1440 and wide desktop. Check empty and populated progress, long text, keyboard focus, mobile nav overlap, scroll behaviour, and every existing flow. Record mismatches and correct them before release.

## Release checklist

- [ ] TypeScript typecheck and production build
- [ ] Generated `main.js` exactly synchronized with `src/main.ts`
- [ ] Worker preview and same-origin health endpoint verified
- [ ] Browser tests at 320/375/390/768/1024/1440
- [ ] No horizontal overflow or covered controls
- [ ] All navigation destinations work
- [ ] Practice: mixed/focused, blank/correct/wrong, retry, hint, worked solution, keypad and keyboard
- [ ] Flashcards: reveal, next, review again, got it, persistence
- [ ] Exam Prep: all reveal buttons and checklist persistence
- [ ] Live Study: start, resume, answer, confidence, hint, report, persistence
- [ ] Study Coach: ready/offline/failure states; explicit opt-in only
- [ ] Reduced motion, reduced transparency, keyboard focus and touch target checks
- [ ] Actual screenshot review and production deployment verification


## Latest iteration — quiet editorial workspace

The follow-up pass replaces the earlier dark study-room styling instead of layering more decoration onto it.

### Visual direction
- Keep the canvas flat and monochrome: ink, graphite, off-white and neutral slate only.
- Use Instrument Serif for expressive page and card headings, with Instrument Sans for interface copy and controls.
- Keep the desktop left rail and sticky top bar practical and restrained, taking navigation cues from Cloudflare's dense but calm dashboard structure.
- Keep glass restricted to the navigation surfaces where it improves continuity; the learning content itself remains opaque and crisp.
- Use layout grids for grouping real destinations and actions. Do not add a patterned grid background, ambient glow, grain, cursor-follow treatment, parallax or decorative colour.
- Use transitions for page changes, focus, hover, pressed states and progress updates. Motion must be brief, predictable, and disabled under reduced-motion preferences.

### Overview hierarchy
1. Maths practice heading and exact scope: 35 Higher Tier questions across Number, Algebra, Surds and Equations.
2. One primary mixed-practice action with real question completion progress.
3. Four direct unit destinations with question counts and unit progress.
4. Three secondary destinations: Flashcards, Study resources and Live Study.

Remove the slogan/date decoration, duplicated activity metrics, subject catalogue and redundant quick-link section from the overview. Those elements do not improve the first navigation decision.

### UX invariants
- Every card and button shown as interactive has a real destination or action.
- The main navigation stays consistent between Overview, Practice, Flashcards, Study resources and Live Study.
- Page changes return the learner to the top and use a brief transition; smooth scrolling respects reduced-motion settings.
- Progress comes from the existing browser-local question IDs. Counts and completion bars must remain truthful.
- No learning content, question validation, flashcard data, local storage schemas, Worker routes or privacy behaviour is changed.
