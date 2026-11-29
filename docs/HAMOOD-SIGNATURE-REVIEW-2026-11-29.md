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
