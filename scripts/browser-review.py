from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os

BASE = os.environ.get("STUDEED_URL", "http://127.0.0.1:8787")
OUT = Path("visual-review")
OUT.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 980}, device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    response = page.goto(BASE, wait_until="networkidle")
    assert response and response.status == 200, "Studeed did not return HTTP 200"
    expect(page.locator("#home")).to_have_class("view active")
    expect(page.locator(".rail")).to_be_visible()
    expect(page.locator("#dockToggle")).to_be_visible()
    assert page.locator(".mobile-nav").count() == 0, "The duplicate mobile navigation must be removed"

    theme = page.evaluate("""() => ({
      colorScheme: getComputedStyle(document.documentElement).colorScheme,
      bodyFont: getComputedStyle(document.body).fontFamily,
      railBlur: getComputedStyle(document.querySelector('.rail')).backdropFilter,
      railPosition: getComputedStyle(document.querySelector('.rail')).position,
      topbarPosition: getComputedStyle(document.querySelector('.topbar')).position,
      accent: getComputedStyle(document.documentElement).getPropertyValue('--sage').trim()
    })""")
    assert theme["colorScheme"] == "dark", f"Expected graphite surfaces: {theme}"
    assert "Instrument Sans" in theme["bodyFont"], f"Expected Instrument Sans: {theme}"
    assert "blur" in theme["railBlur"], f"Expected frosted navigation dock: {theme}"
    assert theme["railPosition"] == "fixed", f"Expected the universal fixed dock: {theme}"
    assert theme["topbarPosition"] == "sticky", f"Expected a sticky frosted topbar: {theme}"
    assert theme["accent"] == "#c7e6a6", f"Expected the existing sage accent: {theme}"

    # The contextual drawer is closed until deliberately opened.
    expect(page.locator("#workspaceDrawer")).to_be_hidden()
    page.locator("#drawerToggle").click()
    expect(page.locator("#workspaceDrawer")).to_be_visible()
    expect(page.locator("#drawerHome")).to_be_visible()
    page.locator("#drawerClose").click()
    expect(page.locator("#workspaceDrawer")).to_be_hidden()

    # The same compact dock expands; it does not reserve a second content column.
    page.locator("#dockToggle").click()
    expect(page.locator(".app")).to_have_class("app dock-expanded")
    expect(page.locator("#dockScrim")).to_be_hidden()
    page.wait_for_timeout(280)
    dock_width = page.locator(".rail").evaluate("el => el.getBoundingClientRect().width")
    assert dock_width >= 230, f"The expanded dock did not reach its intended width: {dock_width}"
    page.screenshot(path=str(OUT / "dock-expanded.png"), full_page=True)
    page.locator("#dockToggle").click()

    # Layout widths and horizontal overflow.
    for width in (320, 375, 390, 768, 1024, 1440):
        page.set_viewport_size({"width": width, "height": 980})
        page.goto(BASE, wait_until="networkidle")
        page.screenshot(path=str(OUT / f"overview-{width}.png"), full_page=True)
        metrics = page.evaluate("""() => {
          const width = document.documentElement.clientWidth;
          return {
            viewport: width,
            body: document.body.scrollWidth,
            doc: document.documentElement.scrollWidth,
            overflowers: [...document.querySelectorAll("body *")].map(el => {
              const r = el.getBoundingClientRect();
              const s = getComputedStyle(el);
              return {tag:el.tagName, id:el.id, className:typeof el.className === "string" ? el.className : "", left:Math.round(r.left), right:Math.round(r.right), width:Math.round(r.width), overflowX:s.overflowX, position:s.position};
            }).filter(x => x.right > width + 1 || x.left < -1).sort((a,b)=>b.right-a.right).slice(0,12)
          };
        }""")
        assert metrics["body"] <= width + 1 and metrics["doc"] <= width + 1, f"Horizontal overflow at {width}px: {metrics}"

    page.set_viewport_size({"width": 1440, "height": 980})
    page.goto(BASE, wait_until="networkidle")
    expect(page.locator(".unit-step")).to_have_count(4)
    expect(page.locator(".activity-link")).to_have_count(3)
    expect(page.locator(".mixed-card")).to_be_visible()

    # Practice: set selection lives in the drawer; retry and explanation remain.
    page.locator('button[data-view="practice"]').click()
    expect(page.locator("#practice")).to_have_class("view active")
    page.locator("#drawerToggle").click()
    expect(page.locator("#drawerPractice")).to_be_visible()
    expect(page.locator("#practiceOptionsMount #unitfilter")).to_be_visible()
    page.locator("#unitfilter").select_option("U03H")
    page.locator("#startfiltered").click()
    expect(page.locator("#qcode")).to_contain_text("U03H")
    page.locator("#answer").fill("not-an-answer")
    page.locator('#answerform button[type="submit"]').click()
    expect(page.locator("#feedback.retry")).to_be_visible()
    page.locator("#answer").fill("still-wrong")
    page.locator('#answerform button[type="submit"]').click()
    expect(page.locator("#feedback.bad")).to_be_visible()
    expect(page.locator(".worked-solution")).not_to_be_empty()
    page.screenshot(path=str(OUT / "practice.png"), full_page=True)

    # Flashcards: retain reveal, recall and local persistence.
    page.locator('button[data-view="flashcards"]').click()
    expect(page.locator("#flashcards")).to_have_class("view active")
    page.locator("#drawerToggle").click()
    expect(page.locator("#drawerFlashcards")).to_be_visible()
    expect(page.locator("#flashcardStatsMount #stilllearning")).to_be_visible()
    page.locator("#drawerClose").click()
    page.locator("#flip").click()
    expect(page.locator("#cardlabel")).to_contain_text("answer")
    page.locator("#known").click()
    assert page.evaluate("localStorage.getItem('studeed-flashcards')"), "Flashcard state was not saved"
    page.screenshot(path=str(OUT / "flashcards.png"), full_page=True)

    # Study resources: worked examples and checklist persistence.
    page.locator('button[data-view="exam-prep"]').click()
    expect(page.locator("#exam-prep")).to_have_class("view active")
    page.locator('[data-reveal="u01-exam-answer"]').click()
    expect(page.locator("#u01-exam-answer")).to_have_class("exam-answer show")
    page.locator('[data-exam-task="maths"]').check()
    assert page.evaluate("localStorage.getItem('studeed-exam-prep-v1')"), "Checklist state was not saved"
    page.screenshot(path=str(OUT / "resources.png"), full_page=True)

    # Tutoring keeps guided practice and explicit tutor requests distinct.
    page.locator('button[data-view="live"]').click()
    expect(page.locator("#live")).to_have_class("view active")
    expect(page.locator("#liveEmpty h1")).to_contain_text("Tutoring")
    expect(page.locator("#liveTutorPanel")).to_be_visible()
    page.locator("#drawerToggle").click()
    expect(page.locator("#drawerTutoring")).to_be_visible()
    expect(page.locator("#tutorSettingsMount #liveTutorSubject")).to_be_visible()
    page.locator("#drawerClose").click()
    page.locator("#liveStart").click()
    expect(page.locator("#liveActive")).to_be_visible()
    page.locator("#liveAnswer").fill("0")
    page.locator("#liveCheck").click()
    expect(page.locator("#liveFeedback")).to_be_visible()
    assert page.evaluate("localStorage.getItem('studeed-live-session-v1')"), "Tutoring progress was not saved"
    page.screenshot(path=str(OUT / "tutoring.png"), full_page=True)

    # Mobile: same dock and drawer, no second navigation bar.
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE, wait_until="networkidle")
    expect(page.locator(".rail")).to_be_visible()
    expect(page.locator(".mobile-nav")).to_have_count(0)
    unit_layout = page.locator(".unit-step").evaluate_all("""rows => rows.map(row => {
        const title = row.querySelector(":scope > strong").getBoundingClientRect();
        const track = row.querySelector(".unit-step-track").getBoundingClientRect();
        const foot = row.querySelector(".unit-step-foot").getBoundingClientRect();
        return {titleBottom:Math.round(title.bottom), trackTop:Math.round(track.top), trackBottom:Math.round(track.bottom), footTop:Math.round(foot.top)};
    })""")
    assert all(x["titleBottom"] <= x["trackTop"] and x["trackBottom"] <= x["footTop"] for x in unit_layout), f"Mobile unit title/progress overlap: {unit_layout}"
    page.locator("#dockToggle").click()
    expect(page.locator("#dockScrim")).to_be_visible()
    page.wait_for_timeout(280)
    mobile_dock_width = page.locator(".rail").evaluate("el => el.getBoundingClientRect().width")
    assert mobile_dock_width >= 230, f"The mobile dock did not fully expand: {mobile_dock_width}"
    page.screenshot(path=str(OUT / "mobile-dock-expanded.png"), full_page=True)
    page.mouse.click(330, 700)
    expect(page.locator("#dockScrim")).to_be_hidden()
    page.locator("#drawerToggle").click()
    expect(page.locator("#workspaceDrawer")).to_be_visible()
    page.wait_for_timeout(280)
    page.screenshot(path=str(OUT / "mobile-drawer.png"), full_page=True)
    page.locator("#drawerClose").click()
    page.locator('button[data-view="practice"]').click()
    expect(page.locator("#practice")).to_have_class("view active")
    page.wait_for_timeout(300)
    expect(page.locator("#drawerScrim")).to_be_hidden()
    expect(page.locator("#dockScrim")).to_be_hidden()
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1"), "Mobile practice horizontal overflow"
    page.screenshot(path=str(OUT / "mobile-practice.png"), full_page=True)
    page.locator('button[data-view="live"]').click()
    expect(page.locator("#live")).to_have_class("view active")
    page.wait_for_timeout(300)
    expect(page.locator("#drawerScrim")).to_be_hidden()
    expect(page.locator("#dockScrim")).to_be_hidden()
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1"), "Mobile Tutoring horizontal overflow"
    page.screenshot(path=str(OUT / "mobile-tutoring.png"), full_page=True)

    assert not errors, "Browser JavaScript errors: " + " | ".join(errors)
    (OUT / "results.txt").write_text(
        "PASS: universal dock, contextual drawer, responsive screens, practice retry, "
        "unit selection, flashcard recall, checklist and Tutoring persistence.\n"
    )
    browser.close()
