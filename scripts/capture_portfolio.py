"""Capture public, non-authenticated application views for human review. No secrets."""
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright, TimeoutError as BrowserTimeout

OUT = Path("capture-output")
OUT.mkdir(exist_ok=True)
WIDTH, HEIGHT = 1600, 1000
FLEET = "https://fleetintel.streamlit.app/"
GHOST = "https://ghost-warehouse.vercel.app"
captures, failures = [], []

def safe_page(page, origin):
    if not page.url.startswith(origin):
        raise RuntimeError("Unexpected redirect: " + page.url)
    if page.locator('[data-testid="stException"]').count():
        raise RuntimeError("Streamlit exception displayed")
    if re.search(r"^(?:Internal Server Error|Application error|Access Denied|404: This page could not be found)", page.locator("body").inner_text().strip(), re.I):
        raise RuntimeError("Error page displayed")

def capture(page, project, key, title, caption, origin, target=None):
    safe_page(page, origin)
    if target is not None:
        target.wait_for(state="visible", timeout=30000)
        target.scroll_into_view_if_needed(timeout=15000)
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(900)
    safe_page(page, origin)
    filename = f"{project}-{key}.jpg"
    page.screenshot(path=str(OUT / filename), type="jpeg", quality=88, animations="disabled", timeout=30000)
    captures.append(dict(project=project, id=key, file=filename, title=title, caption=caption,
                         url=page.url, capturedAt=datetime.now(timezone.utc).isoformat(), width=WIDTH, height=HEIGHT))
    print("CAPTURED", filename, flush=True)

def attempt(name, fn):
    try:
        fn()
    except Exception as exc:
        failures.append({"view":name, "error":str(exc)[:400]})
        print("UNAVAILABLE", name, str(exc)[:400], flush=True)

def ghost_view(browser, key, route, heading, title, caption):
    page = browser.new_page(viewport={"width":WIDTH, "height":HEIGHT}, device_scale_factor=1)
    try:
        response = page.goto(GHOST + route, wait_until="domcontentloaded", timeout=60000)
        if not response or not response.ok:
            raise RuntimeError("Non-successful HTTP response")
        page.get_by_role("heading", name=re.compile(heading, re.I)).first.wait_for(state="visible", timeout=30000)
        page.wait_for_timeout(1200)
        capture(page, "ghost-warehouse", key, title, caption, GHOST + "/")
    finally:
        page.close()

def select_fleet(page, label):
    sidebar = page.locator('[data-testid="stSidebar"]')
    candidate = sidebar.get_by_text(label, exact=True).first
    if candidate.count():
        candidate.click(timeout=10000)
    else:
        page.get_by_role("tab", name=label, exact=True).click(timeout=10000)

def fleet_ready(page):
    page.get_by_text(re.compile(r"FleetIQ|Commercial Vehicle Intelligence|Vehicle Intelligence", re.I)).first.wait_for(state="visible", timeout=120000)
    body = page.locator("body").inner_text(timeout=15000)
    if re.search(r"app is sleeping|wake this app|does not exist|unable to load|application error", body, re.I):
        raise RuntimeError("FleetIQ unavailable: " + body[:240])
    page.get_by_text(re.compile(r"Distinct complaint IDs|Vehicle Intelligence|Complaint", re.I)).first.wait_for(state="visible", timeout=45000)
    if not re.search(r"FleetIQ|Fleet IQ|Vehicle Intelligence|Compare Vehicles|Commercial Vehicle", page.locator("body").inner_text(), re.I):
        raise RuntimeError("FleetIQ content not detected; refusing screenshot")
    safe_page(page, FLEET)

def fleet_views(browser):
    page = browser.new_page(viewport={"width":WIDTH, "height":HEIGHT}, device_scale_factor=1)
    try:
        response = page.goto(FLEET, wait_until="domcontentloaded", timeout=60000)
        print("FleetIQ initial response", response.status if response else "none", "url", page.url, flush=True)
        print("FleetIQ initial body", page.locator("body").inner_text(timeout=15000)[:600], flush=True)
        # Community Cloud sleeping apps show a wake-up page before Streamlit mounts.
        # Poll for the wake button or the real app, then allow cold start time.
        for _ in range(36):
            wake = page.get_by_role("button", name=re.compile(r"get this app back up|wake up|yes, get this app back up", re.I))
            if wake.count() and wake.first.is_visible():
                wake.first.click(timeout=10000)
                print("FleetIQ wake-up requested", flush=True)
                break
            if page.get_by_text(re.compile(r"FleetIQ|Commercial Vehicle Intelligence|Vehicle Intelligence", re.I)).count():
                break
            page.wait_for_timeout(5000)
        try:
            fleet_ready(page)
        except Exception:
            page.screenshot(path=str(OUT / "fleetiq-startup-diagnostic.png"), full_page=True, timeout=15000)
            (OUT / "fleetiq-startup-url.txt").write_text(page.url + "\\n" + page.locator("body").inner_text(timeout=10000)[:3000])
            raise
        capture(page,"fleetiq","overview","FleetIQ application overview","Public FleetIQ analytical interface and vehicle research controls.",FLEET)
        def hotspots():
            sidebar = page.locator('[data-testid="stSidebar"]')
            if sidebar.get_by_text("Vehicle Intelligence",exact=True).count():
                select_fleet(page,"Vehicle Intelligence")
                sidebar.get_by_text("Failure Hotspots",exact=True).first.wait_for(state="visible",timeout=30000)
            select_fleet(page,"Failure Hotspots")
            heading = page.get_by_role("heading", name=re.compile("Expanded mechanical cutaway",re.I)).first
            heading.wait_for(state="visible",timeout=45000)
            # Bring the actual diagram into the viewport instead of the page header.
            heading.evaluate("(el) => el.scrollIntoView({block:'start'})")
            page.wait_for_timeout(900)
            capture(page,"fleetiq","hotspots","Failure hotspots","Generic mechanical cutaway with reported vehicle-system intelligence; not failure probabilities.",FLEET)
        attempt("fleetiq-hotspots",hotspots)
        def engineering():
            select_fleet(page,"Data Engineering Explorer")
            heading=page.get_by_role("heading",name=re.compile("Source-to-dashboard pipeline|Data Engineering Explorer",re.I)).first
            heading.wait_for(state="visible",timeout=45000)
            heading.evaluate("(el) => el.scrollIntoView({block:'start'})")
            capture(page,"fleetiq","engineering","Data Engineering Explorer","Source lineage and analytical engineering interface, as available in the public release.",FLEET)
        attempt("fleetiq-engineering",engineering)
    finally:
        page.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True)
    try:
        attempt("fleetiq-overview",lambda: fleet_views(browser))
        for key,route,heading,title,caption in [
          ("overview","/command-center","Warehouse Command Center","Warehouse Command Center","Public warehouse operations command center with synthetic business data."),
          ("operations","/archived-operations","Historical operations dashboard","Historical operations dashboard","Historical operational trends and matched synthetic scenario comparisons."),
          ("engineering","/data-engineering","Explore the engineering behind the analytics","Data Engineering Explorer","Relational modeling, lineage and data quality evidence in the public workspace.")
        ]:
            attempt("ghost-warehouse-"+key,lambda key=key,route=route,heading=heading,title=title,caption=caption: ghost_view(browser,key,route,heading,title,caption))
    finally:
        browser.close()

(OUT / "manifest.json").write_text(json.dumps({"captures":captures},indent=2)+"\n")
(OUT / "capture-report.json").write_text(json.dumps({"captures":len(captures),"failures":failures},indent=2)+"\n")
# Require both cover images before staging the gallery; unavailable optional views remain documented.
if not all(any(c["project"]==p and c["id"]=="overview" for c in captures) for p in ("fleetiq","ghost-warehouse")):
    raise SystemExit("Both public overview captures are required before staging.")
