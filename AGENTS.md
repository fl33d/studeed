# studeed — project instructions

studeed is a browser-based GCSE learning app. Its main work is topic practice, worked explanations, flashcards and exam preparation. The optional Study Coach is a separate, explicit request.

## Shared Fleed working standard

- `fleed.app` is the approved visual reference. Do not modify its source, copy or deployment as part of work on studeed.
- Carry across its visual restraint: clear hierarchy, deliberate spacing, aligned content, quiet borders, neutral surfaces, limited colour and direct controls.
- Keep studeed's own learning structure. Do not turn it into a project portal, generic SaaS dashboard or chatbot-first interface.
- Keep the sage accent for meaningful learning feedback and progress only. Do not use it as decoration on every component.
- Avoid gradients, glowing cards, fake metrics, decorative labels, unnecessary panels, cursor effects and motion that competes with the question.
- Use plain, direct language. No motivational slogans, marketing claims, inflated adjectives or labels that repeat what the page already says.
- Keep product names lowercase: `fleed`, `pergus`, `fleedfolio`, `studeed`.

## Learning content and privacy

- Preserve existing question IDs, answer validation, worked solutions, hints, flashcards, local progress schemas and Worker routes unless the task explicitly requires a migration.
- Do not invent exam-board approval, syllabus coverage, school requirements or assessment dates. State the exact scope and limitations of the supplied content.
- Keep Maths checking and progress in the browser where currently implemented.
- The optional Study Coach must remain an explicit user action. Send only the question and work the learner chooses to submit. Keep provider credentials and Workers AI calls on the Worker side; never expose secrets in browser code.
- Make clear when a feature sends information to a server or external model. Follow the current teacher/school rules stated in the product.
- Do not add accounts, tracking, cross-device sync or new data collection without an explicit product decision and privacy review.

## Working method

1. Inspect current source, local storage keys, Worker routes, deployment config, documentation and tests before changing anything.
2. Confirm the requested behaviour in the app before editing. Preserve existing flows and backwards compatibility.
3. Make the smallest complete change and reuse existing styles and components.
4. Use parallel agents only for independent work with explicit file ownership. Do not edit the same file concurrently. Integrate and test the combined result.
5. Run `npm run typecheck` and `npm run build`. Run browser checks for the affected flow.
6. Check real screens at 320, 375, 390, 768, 1024 and 1440px where layout changes. Verify keyboard, touch, reduced motion, long text, empty state, progress state and error state.
7. Verify any changed curriculum, API, package, service or deployment fact against current primary sources and record the date.
8. Inspect the final diff. Report only checks that actually ran. A successful build is not proof that the live site or every learning flow works.

Correctness, reliability, content quality, design, accessibility, privacy, performance, maintainability and documentation are all requirements. Do not silently trade one away for another.
