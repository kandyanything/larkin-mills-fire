"""Paterson Fire Department concept, design 1 (one long page, paterson-fire/design-1/), with the owner's
rendering of Fire Headquarters beside the headline. Run with the repo served on 8765. Photos from
patersonfirehistory.com cannot load here and fall back."""
import json
from playwright.sync_api import sync_playwright
URL = 'http://localhost:8765/paterson-fire/design-1/index.html'
ARGS = ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
LEFT = ['Newark Fire', 'New Vernon', 'Pequannock', 'Harding', 'Ironbound', 'Santa', 'Larkin', 'Donate']
ok = []
def check(n, c, x=''): ok.append((n, bool(c))); print(('  ok   ' if c else '  FAIL ') + n + (' | ' + str(x) if x != '' else ''))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS); errs = []
    def page(w=1440, h=900, seen=True, **kw):
        ctx = b.new_context(viewport={'width': w, 'height': h}, **kw); pg = ctx.new_page()
        pg.route('**/*', lambda r: r.abort() if ('patersonfirehistory' in r.request.url or 'wixstatic' in r.request.url or 'weather.gov' in r.request.url) else r.continue_())
        pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e))); pg.on('console', lambda m: errs.append(m.text[:140]) if m.type == 'error' and 'ERR_' not in m.text else None)
        if seen: pg.add_init_script("try{localStorage.setItem('welcome-off:launch','1')}catch(e){}")
        return ctx, pg
    has = lambda pg, sel: pg.evaluate("!!document.querySelector(%s)" % json.dumps(sel))

    ctx, pg = page(seen=False); pg.goto(URL); pg.wait_for_timeout(1900)
    check('first visit: the welcome opens', has(pg, 'dialog.wl[open]') and 'Paterson' in pg.inner_text('dialog.wl'))
    ctx.close()

    ctx, pg = page(); pg.goto(URL); pg.wait_for_timeout(2500)
    menu = pg.evaluate("Array.from(document.querySelectorAll('.nav a')).map(a => a.textContent.trim())")
    check('menu from the data', menu[:8] == ['Join', 'Chief', 'Firehouses', 'Companies', 'History', 'Remember', 'Safety', 'Contact'], menu)
    r = pg.evaluate("[Math.round(document.querySelector('.hero').getBoundingClientRect().bottom), innerHeight, document.querySelector('.hero-pic img').getAttribute('src'), Math.round(document.querySelector('.hero-pic img').getBoundingClientRect().right), Math.round(document.querySelector('.hero--split h1').getBoundingClientRect().left)]")
    check('hero: the whole rendering of headquarters beside the headline, on the first screen', has(pg, '.hero--split.hero--wide') and r[0] <= r[1] and r[2].endswith('firehouse-front-paterson.jpg') and r[3] <= r[4] and pg.inner_text('#hero-h').startswith("Paterson's firefighters"), r)
    order = pg.evaluate("Array.from(document.querySelectorAll('main > section')).map(s => s.id)")
    want = ['top', 'help', 'chief', 'stations', 'calls', 'year', 'join', 'apparatus', 'special', 'ems', 'officers', 'mayor', 'safety', 'prevention', 'photos', 'history', 'remember', 'members', 'community', 'partners', 'contact']
    check('sections in the planned order', [x for x in order if x in want] == want, order)
    body = pg.evaluate("document.body.innerText")
    check('nothing left from the other sites', not any(w in body for w in LEFT), [w for w in LEFT if w in body])
    check('seven firehouses, five rig tabs', pg.locator('.sta').count() == 7 and pg.locator('.rig-tab').count() == 5)
    check("the chief's page: career ladder and eight photos; the deputies follow later without him", pg.locator('#chief .profile-ladder li').count() == 7 and pg.locator('#chief .profile-photos img').count() == 8 and pg.locator('#officers').inner_text().count('Deputy Chief') >= 4 and pg.locator('#officers .chief').count() == 0)
    check("the mayor's page, with his photo", 'Sayegh' in pg.inner_text('#mayor') and pg.get_attribute('#mayor .profile-pic img', 'src').endswith('mayor-sayegh.jpg'))
    check('history: 17 entries and 12 chiefs; 37 names on the roll', pg.locator('#history .timeline li').count() == 17 and pg.locator('.chiefs li').count() == 12 and pg.locator('#members .roll li').count() == 37)
    check('the monument section comes after the history', pg.evaluate("document.getElementById('history').compareDocumentPosition(document.getElementById('remember')) & 4") and 'We remember.' in pg.inner_text('#remember'))
    tags = pg.evaluate("Array.from(document.querySelectorAll('.sample-tag')).map(t => t.closest('section') && t.closest('section').id).filter(Boolean)")
    check('every placeholder section is tagged', set(tags) >= {'calls', 'officers', 'join', 'photos', 'safety', 'partners', 'contact'}, sorted(set(tags)))
    ctx.close()

    ctx, pg = page(); pg.goto(URL + '?tour'); pg.wait_for_timeout(1500); seen = []
    for i in range(10):
        seen.append(pg.evaluate("(document.querySelector('.tour-focus')||{id:'end'}).id"))
        if has(pg, '[data-tour-next]'): pg.click('[data-tour-next]'); pg.wait_for_timeout(900)
    check('the tour walks the page', seen[:9] == ['top', 'help', 'stations', 'join', 'chief', 'history', 'remember', 'safety', 'partners'], seen)
    ctx.close()

    ctx, pg = page(); JS = open(__file__.replace('pat1_b.py', 'contrast_js.txt')).read(); pg.goto(URL); pg.wait_for_timeout(1800)
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)"); pg.wait_for_timeout(600)
    bad = pg.evaluate(JS); check('every piece of text has readable contrast', not bad, bad[:4])
    pg.goto(URL + '?alert'); pg.wait_for_timeout(1500)
    check('weather alerts: the sample shows, for Paterson', pg.evaluate("(() => { var w = document.getElementById('wx'); return !!w && !w.hidden && w.textContent.indexOf('Sample alert') !== -1 && w.textContent.indexOf('Paterson') !== -1 })()"))
    ctx.close()
    ctx, pg = page(390, 844, device_scale_factor=2, has_touch=True, is_mobile=True); pg.goto(URL); pg.wait_for_timeout(2500)
    check('phone: no sideways scroll', not pg.evaluate("document.documentElement.scrollWidth > innerWidth"))
    ctx.close(); b.close()
print('ALL PASS' if all(v for _, v in ok) else 'FAILURES: ' + ', '.join(n for n, v in ok if not v), '|', len(ok), 'checks | errors:', errs[:6])
