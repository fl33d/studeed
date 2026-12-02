from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os

BASE = os.environ.get("STUDEED_URL", "http://127.0.0.1:8787")
OUT = Path("visual-review")
OUT.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))

    response = page.goto(BASE, wait_until="networkidle")
    assert response and response.status == 200, "Studeed did not return HTTP 200"
    expect(page.locator("#home")).to_have_class("view active")
    expect(page).to_have_title("studeed")
    expect(page.locator(".brand-word")).to_have_text("studeed")
    expect(page.locator(".nav button:visible")).to_have_count(4)
    expect(page.locator('.nav button[data-view="home"]')).to_contain_text("Maths practice")
    expect(page.locator('.nav button[data-view="live"]')).to_contain_text("Tutoring")
    theme = page.evaluate("""() => ({
      colorScheme: getComputedStyle(document.documentElement).colorScheme,
      bodyFont: getComputedStyle(document.body).fontFamily,
      railBlur: getComputedStyle(document.querySelector('.rail')).backdropFilter,
      railPosition: getComputedStyle(document.querySelector('.rail')).position
    })""")
    assert theme["colorScheme"] == "dark", f"Expected the Studeed monochrome ink surface: {theme}"
    assert "Instrument Sans" in theme["bodyFont"], f"Expected the Studeed interface type: {theme}"
    assert "blur" in theme["railBlur"], f"Expected a frosted navigation rail: {theme}"
    assert theme["railPosition"] == "sticky", f"Expected a sticky navigation rail: {theme}"
    select_style = page.locator("#liveTutorSubject").evaluate("(el) => ({appearance:getComputedStyle(el).appearance, radius:getComputedStyle(el).borderRadius})")
    assert select_style["appearance"] == "none", f"Subject dropdown should use the shared custom control style: {select_style}"
    assert select_style["radius"] == "8px", f"Subject dropdown radius should match its existing control style: {select_style}"
    surface = page.evaluate("""() => ({
      topbarDisplay: getComputedStyle(document.querySelector('.topbar')).display,
      navActiveMarker: getComputedStyle(document.querySelector('.nav button.active'), '::after').content,
      confidenceSelected: (() => {
        const b=document.createElement('button');
        b.setAttribute('aria-pressed','true');
        b.textContent='selected';
        document.querySelector('.live-confidence')?.append(b);
        const s=getComputedStyle(b);
        const v={color:s.color,background:s.backgroundColor};
        b.remove();
        return v;
      })(),
      retryText: (() => {
        const box=document.createElement('div');
        box.className='feedback retry show';
        box.innerHTML='<strong>Try again</strong><p>Method guidance</p>';
        document.querySelector('#practice')?.append(box);
        const s=getComputedStyle(box.querySelector('p'));
        const v={color:s.color,background:getComputedStyle(box).backgroundColor};
        box.remove();
        return v;
      })()
    })""")
    assert surface["topbarDisplay"] == "none", f"The duplicate breadcrumb bar should be removed: {surface}"
    assert surface["navActiveMarker"] == "none", f"The broken active navigation marker should be removed: {surface}"
    assert surface["confidenceSelected"]["color"] == "rgb(247, 247, 248)", f"Selected confidence label lacks contrast: {surface}"
    assert surface["retryText"]["color"] != "rgb(0, 0, 0)", f"Retry explanation lacks contrast: {surface}"
    alignment = page.evaluate("""() => {
      const selectors = [".overview-heading", ".mixed-card", ".unit-panel"];
      const lefts = selectors.map(selector => document.querySelector(selector).getBoundingClientRect().left);
      return {lefts, spread: Math.max(...lefts) - Math.min(...lefts)};
    }""")
    assert alignment["spread"] <= 1, f"Main sections are not aligned to one content edge: {alignment}"

    # Review the actual home screen at desktop, tablet and phone widths.
    for width in (320, 375, 390, 768, 1024, 1440):
        page.set_viewport_size({"width": width, "height": 1000})
        page.goto(BASE, wait_until="networkidle")
        page.screenshot(path=str(OUT / f"home-{width}.png"), full_page=True)
        metrics = page.evaluate("""() => ({
          viewport: document.documentElement.clientWidth,
          body: document.body.scrollWidth,
          doc: document.documentElement.scrollWidth
        })""")
        offenders = page.evaluate("""() => Array.from(document.querySelectorAll("body *")).map(el => {
          const r = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {tag: el.tagName, id: el.id, className: String(el.className || "").slice(0,100),
            left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width),
            minWidth: style.minWidth, widthStyle: style.width, display: style.display};
        }).filter(x => x.right > innerWidth + 1 || x.left < -1)
          .sort((a,b) => b.right - a.right).slice(0, 18)""")
        assert metrics["body"] <= width + 1 and metrics["doc"] <= width + 1, f"Horizontal overflow at {width}px: {metrics}; offenders={offenders}"

    # Overview is a concise route into mixed practice, four focused units and secondary study modes.
    expect(page.locator(".mixed-card")).to_be_visible()
    expect(page.locator(".unit-step")).to_have_count(4)
    expect(page.locator(".activity-link")).to_have_count(3)
    expect(page.locator(".overview-total")).to_have_count(0)
    page.locator('.nav button[data-view="flashcards"]').click()
    expect(page.locator("#flashcards")).to_have_class("view active")
    page.locator('button[data-view="home"]').first.click()
    expect(page.locator("#home")).to_have_class("view active")

    # Practice: direct correct and the guided retry path.
    page.set_viewport_size({"width": 1440, "height": 1000})
    page.goto(BASE, wait_until="networkidle")
    page.locator("#start").click()
    expect(page.locator("#practice")).to_have_class("view active")
    page.locator("#answer").fill("definitely-not-an-answer")
    page.locator('#answerform button[type="submit"]').click()
    expect(page.locator("#feedback.retry")).to_be_visible()
    expect(page.locator('#answerform button[type="submit"]')).to_have_text("Try again")
    page.screenshot(path=str(OUT / "practice-retry.png"), full_page=True)
    page.locator("#answer").fill("still-wrong")
    page.locator('#answerform button[type="submit"]').click()
    expect(page.locator("#feedback.bad")).to_be_visible()
    expect(page.locator(".worked-solution")).not_to_be_empty()
    page.locator("#next").click()

    # Unit pathway launches only that unit; its visible question count is the user-facing progress.
    page.goto(BASE, wait_until="networkidle")
    page.locator('.unit-step[data-start-unit="U01H"]').click()
    expect(page.locator("#qnumber")).to_have_text("question 1 of 10")
    expect(page.locator("#qcode")).to_have_count(0)
    expect(page.locator("#sessionlabel")).to_have_count(0)

    # Flashcards: reveal, rate recall and persist the existing key.
    page.locator('button[data-view="flashcards"]').first.click()
    expect(page.locator("#flashcards")).to_have_class("view active")
    page.locator("#flip").click()
    expect(page.locator("#cardlabel")).to_contain_text("answer")
    expect(page.locator(".deck-info")).to_have_count(0)
    expect(page.locator(".flashcard .cardtop")).to_have_count(0)
    expect(page.locator(".flashcard .cardmark")).to_have_count(0)
    page.locator("#known").click()
    assert page.evaluate("localStorage.getItem('studeed-flashcards')"), "Flashcard state was not saved"
    page.screenshot(path=str(OUT / "flashcards.png"), full_page=True)

    # Study resources: answer reveal and checklist persistence.
    page.locator('button[data-view="exam-prep"]').first.click()
    expect(page.locator("#exam-prep")).to_have_class("view active")
    expect(page.locator("#exam-prep h1")).to_have_text("Exam prep")
    expect(page.locator("#exam-prep .exam-intro")).to_have_count(0)
    expect(page.locator("#exam-prep .exam-hero-note")).to_have_count(0)
    expect(page.locator("#exam-prep .exam-session-copy small")).to_have_count(0)
    exam_metrics = page.locator("#exam-prep").evaluate(
        """el => {
            const selectors = [".exam-hero", ".exam-focus-section > .section-title", ".exam-sessions",
                "#exam-prep > .exam-section:nth-of-type(2) > .section-title", ".exam-unit-grid"];
            const boxes = selectors.map(selector => {
                const r = el.querySelector(selector).getBoundingClientRect();
                return {left:r.left, right:r.right};
            });
            const font = getComputedStyle(el.querySelector("h1")).fontFamily;
            const pseudo = getComputedStyle(el.querySelector(".exam-hero"), "::before").content;
            return {boxes, font, pseudo, scrollWidth:el.scrollWidth, clientWidth:el.clientWidth};
        }"""
    )
    assert "-apple-system" in exam_metrics["font"], f"Study resources should use the Apple system font stack: {exam_metrics['font']}"
    assert exam_metrics["pseudo"] in ("none", "normal"), f"Unwanted revision label is still present: {exam_metrics['pseudo']}"
    removed_label_states = page.locator("#exam-prep").evaluate(
        """el => ({
            subjects: getComputedStyle(el.querySelector(".exam-focus-section > .section-title"), "::after").display,
            tier: getComputedStyle(el.querySelector(".exam-maths-heading > span")).display,
            units: getComputedStyle(el.querySelector(".exam-unit-count")).display,
            question: getComputedStyle(el.querySelector(".exam-question"), "::before").display
        })"""
    )
    assert all(value == "none" for value in removed_label_states.values()), f"Extra Study resources labels are still visible: {removed_label_states}"
    horizontal_edges = [edge for box in exam_metrics["boxes"] for edge in (box["left"], box["right"])]
    assert max(horizontal_edges[::2]) - min(horizontal_edges[::2]) <= 1, f"Study resources left edges do not align: {exam_metrics['boxes']}"
    assert max(horizontal_edges[1::2]) - min(horizontal_edges[1::2]) <= 1, f"Study resources right edges do not align: {exam_metrics['boxes']}"
    expect(page.locator("#exam-prep .exam-unit .exam-tag")).to_have_count(0)
    expect(page.locator("#exam-prep .exam-session")).to_have_count(4)
    expect(page.locator("#exam-prep .exam-unit")).to_have_count(4)
    expect(page.locator("#exam-prep .exam-unit-actions")).to_have_count(4)
    expect(page.locator("#exam-prep .exam-unit-action")).to_have_text([
        "Practise unit ↗", "Practise unit ↗", "Practise unit ↗", "Practise unit ↗"
    ])
    question_flow = page.locator("#exam-prep .exam-unit").evaluate_all(
        """units => units.map(unit => {
            const box = selector => {
                const rect = unit.querySelector(selector).getBoundingClientRect();
                return {left:rect.left, right:rect.right, top:rect.top, bottom:rect.bottom, width:rect.width};
            };
            const unitRect = unit.getBoundingClientRect();
            return {
                unitWidth:unitRect.width,
                heading:box(".exam-card-head"),
                question:box(".exam-question"),
                actions:box(".exam-unit-actions")
            };
        })"""
    )
    assert len(question_flow) == 4, f"Expected four Maths question layouts: {question_flow}"
    for unit_index, metrics in enumerate(question_flow, start=1):
        expected_question_width = min(metrics["unitWidth"], 820)
        assert abs(metrics["question"]["width"] - expected_question_width) <= 2, (
            f"Maths unit {unit_index} question does not use the intended reading width: {metrics}"
        )
        assert metrics["question"]["top"] > metrics["heading"]["bottom"], (
            f"Maths unit {unit_index} question is not below its heading: {metrics}"
        )
        assert metrics["actions"]["top"] >= metrics["question"]["bottom"], (
            f"Maths unit {unit_index} actions are not below its question: {metrics}"
        )
        assert metrics["question"]["left"] >= metrics["heading"]["left"] - 1, (
            f"Maths unit {unit_index} question is misaligned with its heading: {metrics}"
        )
    page.locator('.info-trigger[aria-controls="info-focus-maths"]').click()
    expect(page.locator("#info-focus-maths")).to_be_visible()
    expect(page.locator('.info-trigger[aria-controls="info-focus-maths"]')).to_have_attribute("aria-expanded", "true")
    page.keyboard.press("Escape")
    expect(page.locator("#info-focus-maths")).to_be_hidden()
    page.screenshot(path=str(OUT / "exam-prep.png"), full_page=True)
    maths_reveal = page.locator('[data-reveal="u01-exam-answer"]')
    maths_answer = page.locator("#u01-exam-answer")
    expect(maths_reveal).to_have_text("Show worked answer")
    maths_reveal.click()
    expect(maths_answer).to_have_class("exam-answer show")
    expect(maths_reveal).to_have_attribute("aria-expanded", "true")
    expect(maths_reveal).to_have_attribute("aria-controls", "u01-exam-answer")
    expect(maths_answer).to_have_attribute("aria-hidden", "false")
    expect(maths_reveal).to_have_text("Hide worked answer")
    page.wait_for_function("document.querySelector('#u01-exam-answer')?.style.maxHeight === 'none'")
    answer_height = maths_answer.evaluate("el => ({content:el.scrollHeight, max:getComputedStyle(el).maxHeight})")
    assert answer_height["max"] == "none" or float(answer_height["max"].replace("px", "")) >= answer_height["content"], f"Worked answer is clipped: {answer_height}"
    maths_reveal.click()
    expect(maths_reveal).to_have_attribute("aria-expanded", "false")
    expect(maths_answer).to_have_attribute("aria-hidden", "true")
    expect(maths_reveal).to_have_text("Show worked answer")

    model_reveal = page.locator('[data-reveal="science-a"]')
    model_reveal.click()
    expect(model_reveal).to_have_text("Hide model answer")
    expect(model_reveal).to_have_attribute("aria-expanded", "true")
    model_reveal.click()
    expect(model_reveal).to_have_text("Show model answer")
    expect(model_reveal).to_have_attribute("aria-expanded", "false")

    page.locator('[data-exam-task="maths"]').check()
    assert page.evaluate("localStorage.getItem('studeed-exam-prep-v1')"), "Exam checklist was not saved"

    # Tutoring landing: concise topic list, one quiet coach help affordance, and optional fields.
    page.locator('button[data-view="live"]').first.click()
    expect(page.locator("#live")).to_have_class("view active")
    expect(page.locator("#liveEmpty .eyebrow")).to_have_count(0)
    expect(page.locator(".live-guided-panel")).to_be_visible()
    expect(page.locator(".live-guided-panel h2")).to_have_text("Guided practice")
    expect(page.locator(".live-topic")).to_have_count(5)
    expect(page.locator(".live-topic-list")).to_be_visible()
    expect(page.locator(".live-topics-disclosure")).to_have_count(0)
    expect(page.locator(".live-topic span:not(.live-topic-index)")).to_have_count(0)
    expect(page.locator("#liveTutorSubjectTrigger")).to_have_text("Maths")
    expect(page.locator("#liveTutorSubjectTrigger")).to_have_attribute("aria-expanded", "false")
    page.locator("#liveTutorSubjectTrigger").click()
    expect(page.locator("#liveTutorSubjectOptions")).to_be_visible()
    page.locator('[data-subject-option="English Literature"]').click()
    expect(page.locator("#liveTutorSubject")).to_have_value("English Literature")
    expect(page.locator("#liveTutorSubjectTrigger")).to_contain_text("English Literature")
    expect(page.locator("#liveTutorSubjectTrigger")).to_have_attribute("aria-expanded", "false")
    page.locator("#liveTutorSubjectTrigger").focus()
    page.keyboard.press("ArrowDown")
    expect(page.locator("#liveTutorSubjectOptions")).to_be_visible()
    page.keyboard.press("ArrowDown")
    page.keyboard.press("Enter")
    expect(page.locator("#liveTutorSubject")).to_have_value("Christianity / RE")
    page.locator("#liveTutorSubjectTrigger").click()
    page.locator('[data-subject-option="Maths"]').click()
    expect(page.locator("#liveTutorSubject")).to_have_value("Maths")
    page.locator("#liveTutorSubjectTrigger").focus()
    page.keyboard.press("ArrowDown")
    page.keyboard.press("Escape")
    expect(page.locator("#liveTutorSubjectTrigger")).to_have_attribute("aria-expanded", "false")
    expect(page.locator("#liveTutorSubjectOptions")).to_be_hidden()
    expect(page.locator("#liveEmpty .live-ai-note")).to_have_count(0)
    expect(page.locator("#liveTutorPanel .info-trigger")).to_have_count(1)
    expect(page.locator("#liveTutorTopic")).to_be_hidden()
    expect(page.locator("#liveTutorAttempt")).to_be_hidden()
    page.locator('.info-trigger[aria-controls="info-coach-privacy"]').click()
    expect(page.locator("#info-coach-privacy")).to_be_visible()
    expect(page.locator("#info-coach-privacy")).to_contain_text("Only the question and working you choose to submit are sent when you press Ask coach")
    page.keyboard.press("Escape")
    expect(page.locator("#info-coach-privacy")).to_be_hidden()
    page.screenshot(path=str(OUT / "tutoring-landing.png"), full_page=True)

    # Tutoring session: create a session, save an answer, show feedback.
    page.locator("#liveStart").click()
    expect(page.locator("#liveActive")).to_be_visible()
    page.locator("#liveAnswer").fill("0")
    page.locator("#liveCheck").click()
    expect(page.locator("#liveFeedback")).to_be_visible()
    assert page.evaluate("localStorage.getItem('studeed-live-session-v1')"), "Tutoring state was not saved"
    page.screenshot(path=str(OUT / "tutoring.png"), full_page=True)

    # Mobile navigation stays in the top bar and uses one compact section selector.
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE, wait_until="networkidle")
    expect(page.locator(".mobile-section-select")).to_be_visible()
    expect(page.locator(".mobile-nav")).to_be_hidden()
    expect(page.locator(".mobile-section-select")).to_have_value("home")
    page.locator("#start").click()
    expect(page.locator("#practice")).to_have_class("view active")
    expect(page.locator(".mobile-section-select")).to_have_value("home")
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / "mobile-practice-390.png"), full_page=True)
    page.locator("#practice .back").click()
    expect(page.locator("#home")).to_have_class("view active")
    page.locator("#mobile-section-select").select_option("exam-prep")
    expect(page.locator("#exam-prep")).to_have_class("view active")
    mobile_exam_metrics = page.locator("#exam-prep").evaluate(
        """el => ({scrollWidth:el.scrollWidth, clientWidth:el.clientWidth, viewport:window.innerWidth,
            unitActions:getComputedStyle(el.querySelector(".exam-unit-actions")).flexDirection})"""
    )
    assert mobile_exam_metrics["scrollWidth"] <= mobile_exam_metrics["clientWidth"] + 1, f"Study resources overflows on mobile: {mobile_exam_metrics}"
    assert mobile_exam_metrics["unitActions"] == "row", f"Mobile unit actions are not aligned in a row: {mobile_exam_metrics}"
    page.locator('.info-trigger[aria-controls="info-focus-maths"]').click()
    help_bounds = page.locator("#info-focus-maths").evaluate(
        """el => {
            const r = el.getBoundingClientRect();
            return {left:r.left,right:r.right,viewport:window.innerWidth};
        }"""
    )
    assert help_bounds["left"] >= 0 and help_bounds["right"] <= help_bounds["viewport"], f"Help bubble overflows the phone viewport: {help_bounds}"
    page.keyboard.press("Escape")
    page.locator("#mobile-section-select").select_option("live")
    expect(page.locator("#live")).to_have_class("view active")
    expect(page.locator(".mobile-section-select")).to_have_value("live")
    page.locator('.info-trigger[aria-controls="info-coach-privacy"]').click()
    expect(page.locator("#info-coach-privacy")).to_be_visible()
    coach_help_bounds = page.locator("#info-coach-privacy").evaluate(
        """el => {
            const r = el.getBoundingClientRect();
            return {left:r.left,right:r.right,viewport:window.innerWidth};
        }"""
    )
    assert coach_help_bounds["left"] >= 0 and coach_help_bounds["right"] <= coach_help_bounds["viewport"], f"Coach help overflows the phone viewport: {coach_help_bounds}"
    page.keyboard.press("Escape")
    expect(page.locator("#info-coach-privacy")).to_be_hidden()
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / "mobile-tutoring-390.png"), full_page=True)

    assert not errors, "Browser JavaScript errors: " + " | ".join(errors)
    (OUT / "results.txt").write_text("PASS: alignment, no navigation marker, practice retry, unit selection, flashcards, concise exam prep, contextual help and Escape dismissal, visible guided topics, animated keyboard-accessible subject selector, coach privacy disclosure, optional coach fields, Tutoring persistence, mobile study-resource and coach help bounds, mobile section selector.\n")
    browser.close()
