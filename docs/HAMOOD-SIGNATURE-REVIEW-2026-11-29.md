# Studeed — Hamood signature design review

**Date:** 29 November 2026  
**Target:** `https://study.fleed.app`  
**Base checkpoint:** `58f488895f405014883f53c42660a961ec6970b3`  
**Branch:** `design/hamood-signature-2026`

## Product boundary

Studeed is its own learning workspace. The Hamood visual identity should make the Fleed ecosystem recognisable, while Studeed keeps the calm, supportive and focused character of a learning product.

## Three drafts reviewed

### Draft A — Study atelier (selected)
Use Hamood's ink/paper contrast, careful editorial hierarchy, faint aligned grid, soft ambient light and selective frosted navigation. Keep the existing Studeed sage accent as its own product signal for progress and successful actions; do not turn every control green. Dashboard sections remain recognisable: overview, topics, practice, recall, assessment preparation and Live Study. Session screens become quieter and more focused with clear question, working, hint and explanation hierarchy.

### Draft B — Paper library
A mostly light paper surface with dark text, a serif editorial heading and a slim glass sidebar. Excellent for reading explanations and browsing topic resources, but too bright for the product's existing dark workspace and less cohesive with the rest of the ecosystem.

### Draft C — Focus cockpit
A full-screen session environment with almost no navigation, bold timer and large answer surface. Useful as a dedicated future session mode, but wrong as the whole product because topic discovery, flashcards, progress and the coach need a persistent structure.

**Decision:** Draft A. Keep the existing product information architecture and local-first flow. This is a visual refinement, not a new learning product.

## Tokens and interaction

- Hamood base: `#09090b`, `#111114`, `#19191d`, `#f7f7f8`, `#dedee2`, `#a6a6af`, `#73737d`.
- Preserve Studeed's current sage accent for learning progress and state; use the cooler Hamood neutral accent only for non-semantic focus/decoration.
- Use frosted glass for the rail/topbar only where contrast remains readable.
- Keep type scale, left edges, section gutters and card spacing aligned; avoid tiny tracking-heavy text for long explanations.
- Reduced motion removes animation but never hides learning content.

## Product and data guardrails

- Preserve current practice/question bank, worked solutions, flashcard deck, Live Study, Study Coach, and subject navigation.
- Preserve `studeed-progress`, `studeed-flashcards` and `studeed-exam-prep-v1` localStorage keys and their migrations.
- Keep progress local to the browser unless a separate privacy design is approved.
- Keep any Study Coach request opt-in and routed through the same-origin Worker endpoint. Never expose Workers AI credentials or bindings in browser code.
- Do not imply that upcoming subjects, account sync, teacher integrations or unimplemented features already work.
- No new accounts, analytics tracking, database, paid services, DNS or deployment changes in this visual branch.

## QA

Check overview with zero and non-zero progress, every navigation section, mixed and focused practice, hints, answer submission, worked feedback, flashcard reveal/rating, exam preparation, Live Study persistence, optional Study Coach request, browser refresh, narrow mobile rail, keyboard focus and reduced motion at 375/768/1440 widths.

## Change boundary

This branch adds a loaded signature stylesheet after the current inline base styles. No TypeScript, question content, local storage, Worker or deployment configuration is changed.

## Iteration cycle 2 — research-informed direction

**New draft: Draft D — Quiet learning desk.**

The first signature layer changes core variables and selected cards, but some inline/base colours may remain. Draft D is a full state audit, not simply a darker background.

- Keep a calm ink canvas with a faint grid, subtle paper/graphite panels and the Hamood editorial hierarchy.
- Retain Studeed's sage accent for progress, answer feedback and successful learning state; use the cool Hamood slate only for focus and selected non-semantic states.
- Use one changing star-state marker for the active subject/section. It changes into a stable geometric selection marker; progress is still expressed with clear text and semantic indicators, never the star alone.
- Make the actual question and worked explanation the visual focus. Put hints, confidence, navigation and filters in supporting positions.
- Preserve every existing topic, question, flashcard, exam-prep and Live Study flow; keep progress local and the Study Coach request server-side and opt-in.

### Critique and required review

A blanket dark override is not acceptable if it leaves old hard-coded greens or causes contrast failures. Inventory every component and state, especially answer feedback, flashcard reveal, exam session, Live Study and Study Coach errors. Inspect 375/390/768/1440px, empty/populated progress, keyboard focus and reduced motion.

Reference synthesis: [Apple HIG design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [Material 3 Expressive research](https://design.google/library/expressive-material-design-google-research), [Craft](https://www.craft.do/).


## Full-product redesign — Studeed moves from reskin to a complete experience rethink

**Decision:** Studeed is not a quick theme pass. The earlier "Study atelier" CSS experiment is a visual study only and is not the product redesign. The next design candidate is **Draft D — The learning workspace**. It must be designed, critiqued and tested as a complete product experience, from first visit through question feedback and session review.

### Product audit — current behaviour and protected capabilities

The current implementation is a static single-page app with a TypeScript source compiled to `main.js`, an optional same-origin Cloudflare Worker route for Study Coach, and browser-local progress.

| Current area | Verified existing capability | Redesign boundary |
|---|---|---|
| Overview | Local question totals, correct totals, accuracy; one active Maths subject; several explicitly unavailable subject tiles; quick links | Rebuild home hierarchy and subject availability messaging without pretending more subjects are live |
| Maths practice | 35 original Higher Tier questions across U01H–U04H, mixed/focused sessions, multiple choice and typed input, maths keypad, hints, worked reasoning and common-mistake notes | Rebuild question workspace and responsive answer controls; preserve IDs, accepted answers, validation and feedback |
| Flashcards | 16 Maths Foundations cards, reveal/flip, review-again and got-it states, recall totals | Rebuild deck navigation and card composition; preserve card ordering/data and existing state |
| Exam prep | Maths unit examples plus starter resources for Combined Science, English and Christianity RE; revealable answers and browser-local checkboxes | Reframe as a structured resource library, clearly label starter content vs the fuller Maths set; preserve all existing notes, reveal controls and checklist behaviour |
| Live Study | Fixed 10-question guided Maths session; answer and working autosaved locally; confidence choices, hint, check-answer and a session report; resume capability | Make this the focused session mode with stronger progress and state hierarchy; preserve order, answer checking, resume and report |
| Study Coach | Separate on-demand form; explicit button submission; optional context fields; same-origin Worker API; server-side Workers AI; bounded request and rate-limiting | Give the feature a clear and calm place within the Live Study entry flow; remain opt-in and never send data as the user types |

### Data and privacy invariants

The following browser storage keys and their existing schemas/migrations must remain compatible:

- `studeed-progress` — question totals, completed question IDs and progress version.
- `studeed-flashcards` — known/reviewed card IDs and recall version.
- `studeed-exam-prep-v1` — exam-preparation checklist booleans.
- `studeed-live-session-v1` — current Live Study order, index, answers, working, confidence and session timestamps.

Keep progress on the current device. Do not introduce accounts, analytics, cross-device sync, a new database, or a paid service within this redesign. Do not expose Workers AI bindings or secrets in the browser. Keep the on-demand request route server-side, same-origin, origin-checked and rate-limited. A local progress screen must say exactly what is saved locally; do not imply that the server stores or syncs learner work.

**Privacy correction:** remove the specific school name from the public-facing Live Study description. Refer to the included topics without identifying a school. Avoid inserting a school name, timetable, teacher or assessment details into public copy, analytics, prompts or source screenshots.

### Three complete directions considered

#### Draft A — The resource library

A calm editorial catalogue of subjects, units and learning materials. The user opens a subject, then a unit, then a practice or resource. It gives the content a strong structure and makes future subject expansion straightforward.

**Strengths:** excellent discovery and scalable navigation; clear distinction between courses and resource collections.  
**Weaknesses:** not enough emphasis on resuming an activity; practice and recall can feel like separate destinations rather than a continuous learning loop; risks adding multiple nested levels for the amount of current content.

#### Draft B — Focus studio

The app opens into a near-fullscreen question/session experience. Overview, subject catalogue, practice, flashcards and the coach become secondary entry points. A single activity takes over the screen with progress, working space, hints and feedback.

**Strengths:** strong concentration; works well for Live Study; feels immersive and purpose-built.  
**Weaknesses:** poor first-use discovery; hides the small but useful content library; does not make the difference between the 35-question set, 16 flashcards and starter resources obvious; too dominant as the whole app.

#### Draft C — The learning workspace (selected for the next iteration)

A balanced, content-first dashboard with a stable workspace rail on desktop and an accessible compact navigation on phones. The home view is a concise "what is available / where do I continue?" surface, not a wall of statistics. Practice, flashcards and Live Study open into focused activity modes. Exam prep is a browsable resource area that separates the deeper Maths unit material from the starter subject notes.

**Strengths:** preserves all existing jobs and keeps them understandable; provides a simple route into each mode; supports a richer Studeed identity without turning it into a gamified tracker.  
**Risks:** the app could still become five visually disconnected sections unless navigation, title hierarchy, material, selection state and transition language are shared consistently.

### Research that changed the direction

The new evidence supports a careful blend of clear navigation, task-specific focus and restrained expressive feedback:

- **Apple materials:** Liquid Glass belongs on functional layers such as toolbars, sidebars and navigation, not behind learning content. Its regular material adjusts background luminance to protect legibility; clearer material is reserved for rich media surfaces. Studeed should use dark adaptive glass on the rail/topbar or phone navigation only; question text and worked solutions stay crisp.
- **Apple macOS guidance:** large screens can present more content with fewer nested levels; controls should be hideable when secondary, and shortcuts should complement pointer/touch use. Mobile needs large, predictable tap targets without shrinking the desktop controls.
- **Google Material 3 Expressive:** shape, size, motion, colour and containment can create hierarchy and emotional character. The research also cautions against abandoning familiar interaction patterns: a playful redesign that makes a playlist unrecognisable harms usability. Studeed gets one consistent selected-state star marker and related shape changes, not random shape decoration.
- **Khan Academy:** the home dashboard makes next steps, course progress and the learning queue understandable; mastery indicators appear across course and unit contexts. Studeed can borrow the clear distinction between course/subject and next activity, but it cannot claim a learning queue, mastery system, assignments, gems or streaks without the data and functionality to support them.
- **Brilliant:** lessons begin with a focused concept, visual intuition and active problem-solving with immediate feedback. This suggests a useful question hierarchy—prompt first, answer and working, then feedback and one next action—rather than adding more dashboard widgets.
- **Learning research:** recent classroom meta-analysis found average benefits for retrieval, distributed and interleaved practice, with moderators depending on content, timing and feedback. A review in *Nature Reviews Psychology* also discusses spacing and retrieval practice. These findings inform the experience, but do not justify adding an unsourced "AI recommended next topic" feature or altering validated question content as part of a visual redesign.

Reference sources: [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Apple macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [Google Material 3 Expressive research](https://design.google/library/expressive-material-design-google-research), [Khan Academy learner dashboard](https://support.khanacademy.org/hc/en-us/articles/46935588089997-How-do-I-use-the-student-dashboard-in-Khan-Academy), [Khan Academy skill progress](https://support.khanacademy.org/hc/en-us/articles/47078681852045-Where-can-I-view-my-skill-progress-in-Khan-Academy-Reimagined), [Brilliant learning approach](https://brilliant.org/about/), [2026 classroom practice meta-analysis](https://doi.org/10.1007/s10648-026-10225-5), and [spacing/retrieval review](https://www.nature.com/articles/s44159-022-00089-1).

### Draft D — The learning workspace, second iteration

Draft C is now being refined into a complete composition:

1. **Navigation and frame:** a slim left rail on wide screens, a compact mobile navigation surface with safe-area spacing, a context-aware topbar and a local-save/privacy cue. The rail and topbar use the shared Apple-inspired dark regular glass; content panels do not.
2. **Home / Overview:** a clear greeting/title and date, three factual progress values, one central Maths continuation/practice area, a compact progress detail panel, and quick destinations for Flashcards, Exam prep and Live Study. No calendar, streak, missions, social ranking or invented activity feed.
3. **Subject library:** a truthful "Available now" Maths area, with future/short-form resources clearly separated. Do not disguise "coming soon" pages as fully working courses.
4. **Practice:** a focused one-question-at-a-time workspace. Unit and mixed set are selected before starting; the question and answer are dominant; hints and worked feedback have separate, predictable surfaces; the maths keypad supports touch without overwhelming a keyboard user.
5. **Flashcards:** a tactile but calm flip card, clear front/back hierarchy, visible current-card position, and unmistakable Review again / Got it actions. Do not use a deck timer or gamified streak.
6. **Exam prep:** a browsable resource index grouped by subject with the full Maths U01H–U04H area highlighted as the deeper question set, and the other existing resources honestly labelled as starter examples. Each revealable answer remains in context. The existing checklist remains accessible and locally saved.
7. **Live Study:** a distraction-free session with one question at a time, a stable progress line, separate answer and working areas, a confidence choice, hint, check-answer feedback and a clear next action. The final report reflects recorded answers/confidence and is explicitly not an AI assessment.
8. **Study Coach:** a quiet optional extension of Live Study, with a clear offline/ready state and a prominent "Only sent when you ask" privacy explanation. It does not prefill or send personal information and has no automatic prompts.
9. **Star-state language:** a single small star marker indicates the active nav destination or current focus. When the selected destination changes, that same marker morphs into a related rounded/contained shape. It never becomes a set of decorative stars, a progress meter, or the sole indication of selection.
10. **Visual system:** Hamood ink/paper palette and grid; sage retained only for learning semantics (correctness, learning progress and key learning feedback); a restrained cool slate used for keyboard focus and neutral selection; editorial serif for major page titles, clean sans for content and a mono face only for short technical metadata. Use hairlines, fewer surfaces, larger readable labels and consistent left edges.

### Draft D critique and required refinement

| Area | Risk | Release decision |
|---|---|---|
| Overview | Three stats + multiple quick links can become a card grid | Use one featured "continue / start" region and one concise progress detail; quick actions stay secondary |
| Subject cards | Coming-soon subject tiles create false expectations | Separate live interactive practice from starter material and future content |
| Practice | Combining answer, keypad, hints and feedback is dense on mobile | Stack controls; keypad must never obscure the question or keyboard; keep hints collapsed |
| Flashcards | Card flip can hide the action to rate recall | Keep front/back status and the two rating actions permanently visible when appropriate |
| Exam prep | Long set of static examples can become a long feed | Use a subject index and section navigation; preserve content, avoid excessive accordions |
| Live Study | Multiple metrics compete with question and working | Keep the question central; metrics secondary; confidence choice explicit |
| Study Coach | Could look available when Worker binding is offline | Show truthful readiness state and errors; make requests only on an explicit click |
| Glass | Heavy blur reduces legibility over complex questions | Apply only to navigation and transient tool surfaces; keep content surfaces solid and legible |
| Expressive star | Can become generic sparkle decoration | One active marker, one state transition, no confetti or repeating animation |
| Privacy | Existing copy names a school | Remove the specific school reference; maintain local-only progress and opt-in Coach boundary |

### Required implementation and QA

This is a complete redesign, not a CSS-only pass. Before it can merge, build and review the actual page composition at 320, 375, 390, 768, 1024, 1440 and wide desktop. Test all navigation destinations and verify each visible control. Test practice in mixed/focused mode, wrong/correct/blank input, keypad and keyboard input, hint and worked feedback, flashcard reveal/review/got-it, every exam-answer reveal and checklist persistence, Live Study new/resume/complete/report, Worker ready/offline/failed states, local storage restoration, reduced motion/transparency, keyboard focus and long/empty content.

Do not change question/flashcard text or answer validation during the design pass. If a content error is found, record it separately for a verified content correction. Do not remove a feature to make the redesign easier. This new visual branch is not a production release until the complete page and all flows pass.


## Interaction architecture update — Sparx as a learning-flow reference

The user clarified that **the ecosystem shares the Hamood aesthetic, not a single interaction model**. Studeed should be interactive and task-driven. Hamood supplies its visual signature; Sparx supplies selected learning-flow ideas only.

### Patterns to adapt from Sparx

- **Structured pathways:** a visible route through units, topic steps and tasks, with completion shown accurately.
- **Short, focused tasks:** keep one question/task as the dominant activity, not a huge all-at-once form.
- **Guided retries:** a mistake can lead to another attempt before the worked solution is shown, where this is appropriate for the task.
- **Progressive support:** offer a concise hint, then a worked method and common-mistake explanation. Do not reveal every layer by default.
- **Written method:** provide a dedicated working area where the activity warrants it; do not grade handwritten working unless an actual evaluation feature exists.
- **Clear completion feedback:** identify what was completed and the next available action without streaks, pressure language or fabricated mastery scores.

### Visual boundary

Do not adopt Sparx's branding, colour palette, dense menu or exact card patterns. Use Hamood's ink/paper base, editorial typography, restrained adaptive glass and the single active-state star motif. Retain sage only for meaningful learning outcomes and progress. The UI should feel like Studeed, not a reskinned Sparx clone.

### Implemented on this review branch so far

- Studeed's full shell and overview were rebuilt around one clear Maths entry point, a truthful subject overview and persistent local-save explanation.
- Added a four-unit Mathematics pathway with per-unit progress populated from the existing 35-question bank.
- Added a question reference ID to aid orientation in focused practice.
- Added one guided retry before revealing the worked explanation; completion/progress remains tied to the existing local question IDs and no new storage schema is introduced.
- Preserved the existing question bank, answer checking, hint, worked solution, flashcards, exam-prep content, Live Study and Study Coach endpoint. The generated `app.js` bundle must remain in sync with `src/main.ts` before release.

### QA still required

Test first-wrong → retry → correct; first-wrong → retry → second-wrong → worked explanation; direct correct answer; multiple-choice answer; hint before/after retry; unit completion counters; flashcard reveal and ratings; exam-resource reveals/checklist; Live Study new/resume/complete; mobile navigation; and local-storage persistence.


## Shared aesthetic, product-specific interactive UX

The Fleed ecosystem shares **Hamood's visual identity**, not a single interaction template. The common signature is the ink/paper palette, editorial typography, deliberate grid, restrained Apple-inspired glass on functional layers, ambient detail, precise icon language and the small star-to-shape state motif. That is the part to recognise across the ecosystem.

The user experience must remain native to each product's actual job. Fleedfolio is a canvas/editor with an immersive dock and contextual shelves; Studeed is a guided learning environment with unit paths, retries, worked support and focused sessions; FleedAI is an operational workbench with real run inspection, routing and memory controls; Fleed is an editorial project index. Never add a shared sidebar, dock, dashboard, command palette or workflow simply for visual consistency. Each visible interaction must help the product's real user task, respond clearly to input, and work with keyboard, pointer and touch where appropriate.

**Interactive does not mean noisy.** A useful interaction has an understandable state, a clear response, a way to reverse or recover, and a reduced-motion fallback. The star is a restrained active-state instrument that can morph into a related shape; it is not a universal logo, a sparkle trail or a substitute for a text label. Use richer interactions where they improve the workflow, not decorative animation on every surface.


## Iteration cycle 3 — actual browser review and release state

**Selected direction:** Draft D — The learning workspace, with Studeed's interactive learning model and the Hamood visual signature.

### Refined product decisions

- The visual system remains Hamood-led: dark ink and paper contrast, editorial serif headings, controlled grid, restrained adaptive glass on navigation, a crisp content canvas, and a small morphing star as the selected-state marker.
- The user clarified that the shared Hamood identity must not flatten UX across the ecosystem. Studeed retains its own highly interactive learning experience; Sparx is a reference for learning flow, not branding or a template.
- The four-unit pathway is derived from the actual question bank totals and local completed question IDs: U01H (10), U02H (9), U03H (8) and U04H (8).
- Subject tiles now navigate to the Maths pathway or the appropriate English / Combined Science starter-resource section; they no longer act as styling-only selectors.
- The home screen's progress labels explicitly say that values are in this browser. No server-sync or mastery claim is implied.
- The one-retry practice flow, question identifier, hints, worked solution, common-mistake explanation and unit launch all use the existing question bank and storage structures.
- The specific school reference has been removed from the public Live Study description.

### Browser evidence

The Playwright review on the branch's generated application bundle completed successfully on the current TypeScript source revision and exercised:

- 320, 375, 390, 768, 1024 and 1440px layouts with no horizontal overflow
- actual local Worker preview (HTTP 200)
- subject-card navigation into the Maths pathway and subject resources
- practice wrong → retry → worked solution
- unit selection and question ID
- flashcard reveal, rating and browser persistence
- exam resource answer reveal and local checklist persistence
- Live Study start, answer feedback and browser persistence
- mobile navigation and practice/Live Study at 390px
- zero browser JavaScript exceptions

The build workflow passed type-check, production build, generated `app.js` synchronization, bundle consistency check and Wrangler deployment dry-run. The bundle synchronization bot commit contains the output generated from the tested TypeScript source.

### Remaining release checks

- Re-run the full workflow on the exact current PR head after documentation updates.
- Verify the actual Cloudflare deployment after merge. A successful Worker dry-run is not a live deployment.
- Preserve the current Worker AI binding, same-origin Study Coach endpoint, local progress keys, and question/flashcard content.


## Visual interaction polish — tap and scroll behaviour

Use natural document scrolling and short, restrained state transitions. Buttons and cards should provide immediate tactile feedback, navigation should settle without bouncing, and question content should remain the focus. All motion must respect reduced-motion preferences; never delay answer submission, hide hints behind animation, or animate progress as if it were a performance score.

 
## December 2026 — unified workspace and Tutoring

The user-facing **Live Study** area is now named **Tutoring**. The internal `live` view identifier and `studeed-live-session-v1` local-storage key remain unchanged so existing saved sessions continue to load.

The refreshed shell uses one expandable side dock on desktop and mobile, a full-width learning canvas, and an optional right-hand context drawer. The drawer shows real local question/unit progress, moves practice-set selection out of the question canvas, and hosts flashcard recall context. The mobile bottom navigation is removed so navigation has one consistent interaction model.

Motion is deliberately restrained: the dock expands, the context drawer slides, and view transitions settle quickly. Reduced-motion preferences disable those transitions. The existing question bank, answer validation, retry behaviour, worked explanations, flashcard recall state, exam-preparation checklist, tutoring session state and explicit same-origin tutor request are preserved.

No Worker binding, secret, DNS setting or deployment target is changed by this design branch.
