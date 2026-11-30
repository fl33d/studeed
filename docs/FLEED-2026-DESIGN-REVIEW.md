# Studeed — 2026 Fleed design review

**Direction:** Fleed 2026 / ink-and-paper workspace  
**Scope:** Product shell and presentation only. Existing learning flows and local data remain the source of truth.

## Design decision

Move away from the previous near-black, serif-led dashboard. Studeed should feel like a current Fleed product: a light neutral canvas, strong Inter typography, graphite text, a cool slate highlight, precise borders, and soft material depth. The brand mark and selection state remain restrained.

This is not a copy of the Fleed project index. The product retains its own learning-first structure: a clear practice entry point, unit pathway, subject destinations, progress, recall, study resources, and Live Study.

## Interface principles

- Use the Fleed paper/ink palette (#f0f0f2, #f7f7f8, #17171b) with cool slate (#a7abc2) for selection and focus.
- Keep the main interface in Inter. Avoid tiny, widely tracked monospace labels and oversized editorial-serif headings.
- Use glass for sticky navigation and the mobile dock only. Keep questions, explanations, inputs and answers crisp.
- Give cards visible surface separation, consistent radius and clear hover/focus states.
- Reserve sage for meaningful learning states such as saved/available/correct; do not use it as a decorative accent everywhere.
- Preserve the existing star as a small state/brand detail, not a floating decoration.
- Respect touch targets, keyboard focus, reduced motion and reduced transparency.

## Protected behaviour and data

No changes to the question bank, worked solutions, flashcards, unit IDs, session flow, Study Coach endpoint, Worker AI binding, storage keys or browser-local progress model. Keep the current studeed-progress, studeed-flashcards, studeed-exam-prep-v1 and studeed-live-session-v1 data.

No account system, tracking, cloud progress database, extra services, fabricated metrics or deployment change is part of this pass.

## Review requirements

Check 320, 375, 390, 768, 1024 and 1440px. Verify the horizontal navigation on desktop/tablet, bottom navigation on phones, no horizontal overflow, unit selection, practice retry and answer feedback, flashcard reveal/rating, resource reveals, Live Study persistence, browser console, keyboard focus and reduced motion.
