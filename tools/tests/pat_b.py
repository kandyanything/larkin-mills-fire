"""Paterson Fire Department concept, design 2 (the owner's rendering of Fire Headquarters with seven
doors, paterson-fire/), and the links to design 1. Run with the repo served on 8765. Every other photo
loads from patersonfirehistory.com, which a Claude workspace cannot reach, so here they fall back to
the grey stand-in."""
import json
from playwright.sync_api import sync_playwright
URL = 'http://localhost:8765/paterson-fire/index.html'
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
    bay = lambda pg: pg.evaluate("Array.from(document.querySelectorAll('.bay')).filter(b => !b.hidden).map(b => b.getAttribute('data-bay')).join()")
    up = lambda pg: pg.evaluate("Array.from(document.querySelectorAll('.bdoor')).findIndex(d => d.classList.contains('is-up'))")
    go = lambda pg, h: (pg.goto(URL + h), pg.wait_for_timeout(700))

    ctx, pg = page(seen=False); pg.goto(URL); pg.wait_for_timeout(1900)
    check('first visit: the welcome opens', has(pg, 'dialog.wl[open]') and 'Paterson' in pg.inner_text('dialog.wl'))
    ctx.close()

    ctx, pg = page(); pg.goto(URL); pg.wait_for_timeout(2600)
    check('title and robots say concept', pg.title().startswith('Paterson Fire Department') and pg.get_attribute('meta[name=robots]', 'content').startswith('noindex'))
    labels = pg.evaluate("Array.from(document.querySelectorAll('.lintel')).map(e => e.textContent.trim())")
    check('seven doors on the rendering of headquarters', labels == ['Firehouses', 'Companies', 'People', 'History', 'Remember', 'Safety', 'Join'] and has(pg, '.hero3--side .house--photo') and pg.evaluate("getComputedStyle(document.querySelector('.house-photo')).backgroundImage + document.querySelector('.house--photo').outerHTML").count('firehouse-front-paterson.jpg') > 0, labels)
    r = pg.evaluate("[Math.round(document.querySelector('.house--photo').getBoundingClientRect().bottom), innerHeight]")
    check('the first screen holds the whole firehouse', r[0] <= r[1], r)
    body = pg.evaluate("document.body.innerText")
    check('nothing left from the other sites', not any(w in body for w in LEFT), [w for w in LEFT if w in body])
    check('header button finds a firehouse', pg.inner_text('.site-header .btn') == 'Find your firehouse')
    for i in [0, 3]:
        bx = pg.locator('.bdoor').nth(i).bounding_box(); pg.mouse.move(bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2); pg.wait_for_timeout(950)
        check('pointing lifts door %d' % (i + 1), up(pg) == i)
    pg.mouse.move(300, 300); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('.bdoor')[0].focus()"); pg.keyboard.press('Enter'); pg.wait_for_timeout(600)
    check('Firehouses door: seven firehouse cards', bay(pg) == 'firehouses' and pg.locator('.bay:not([hidden]) .sta').count() == 7)
    pg.fill('#sta-q', 'rescue 2'); pg.wait_for_timeout(300)
    vis = pg.evaluate("Array.from(document.querySelectorAll('.sta')).filter(l => !l.hidden && l.offsetParent).map(l => l.querySelector('h3').textContent)")
    check('firehouse search: "rescue 2" finds Southside', vis == ['Squad 6, Rescue 2 and Rescue 1'], vis)
    pg.fill('#sta-q', 'hillcrest'); pg.wait_for_timeout(300)
    vis = pg.evaluate("Array.from(document.querySelectorAll('.sta')).filter(l => !l.hidden && l.offsetParent).map(l => l.querySelector('h3').textContent)")
    check('firehouse search: "hillcrest" finds Engine 2', vis == ['Engine 2'], vis)
    go(pg, '#apparatus')
    check('Companies door: five rigs, special operations and EMS', bay(pg) == 'companies' and pg.locator('.sheet').count() == 5 and has(pg, '#special') and has(pg, '#ems'))
    go(pg, '#chief'); t = pg.inner_text('#chief')
    check("People: the chief's own page, his career ladder and eight photos", bay(pg) == 'people' and 'Alicea' in t and 'November 29, 2023' in t and pg.locator('#chief .profile-ladder li').count() == 7 and pg.locator('#chief .profile-photos img').count() == 8)
    check('People: the deputies, the mayor and 20 photos', pg.locator('#officers .org-row .org-box').count() == 9 and 'William Bucher' in pg.inner_text('#officers') and pg.locator('#officers .chief').count() == 0 and 'Sayegh' in pg.inner_text('#mayor') and pg.get_attribute('#mayor .profile-pic img', 'src').endswith('mayor-sayegh.jpg') and pg.locator('#photos img').count() == 20)
    go(pg, '#history')
    check('History: 17 entries, 12 chiefs, the Great Fire', bay(pg) == 'history' and pg.locator('#history .timeline li').count() == 17 and pg.locator('.chiefs li').count() == 12 and '459 buildings' in pg.inner_text('#history'))
    go(pg, '#remember'); t = pg.inner_text('.bay:not([hidden])')
    check('Remember: the monument and all 37 names', bay(pg) == 'remember' and 'We remember.' in t and pg.locator('#members .roll li').count() == 37 and 'Scott Rogow' in t and 'Patrick Brophy' in t)
    go(pg, '#prevention')
    check('Safety: advice, the Fire Prevention Bureau, the family, the partners', bay(pg) == 'safety' and 'three or more apartments' in pg.inner_text('#prevention') and has(pg, '#community') and has(pg, '#partners'))
    go(pg, '#join')
    pg.fill('#coat-name', 'alicea'); pg.wait_for_timeout(600); check('name goes on the coat', 'Alicea' in pg.inner_html('#coat') or 'ALICEA' in pg.inner_html('#coat'))
    check('join: Civil Service, four steps', 'Civil Service' in pg.inner_text('#join') and pg.locator('#join .steps li, #join ol li').count() >= 4)
    pg.goto(URL); pg.wait_for_timeout(1200)
    pg.evaluate("document.getElementById('help').scrollIntoView()"); pg.fill('#finder-q', 'landlord'); n = pg.evaluate("Array.from(document.querySelectorAll('.finder-list .task')).filter(l => !l.hidden).map(l => l.querySelector('h3').textContent).join('|')")
    check('finder: "landlord" finds multi-family registration', 'three or more apartments' in n, n)
    check('home: cards for the chief and the mayor lead to their pages', pg.evaluate("Array.from(document.querySelectorAll('#leaders .leader-card')).map(a => a.getAttribute('href')).join()") == '#chief,#mayor')
    pg.click('#leaders .leader-card[href="#mayor"]'); pg.wait_for_timeout(800); check('the mayor card opens the People door at his page', bay(pg) == 'people')
    pg.goto(URL); pg.wait_for_timeout(1200)
    r = pg.evaluate("Array.from(document.querySelectorAll('.runlog tbody tr')).length"); check('calls: six recent big fires, 45,223 calls', r == 6 and '45,223' in pg.inner_text('#calls'))
    tags = pg.evaluate("Array.from(document.querySelectorAll('.sample-tag')).map(t => t.closest('section') && t.closest('section').id).filter(Boolean)")
    check('every placeholder section is tagged', set(tags) >= {'calls', 'join', 'photos', 'safety', 'partners', 'contact'}, sorted(set(tags)))
    fell = pg.evaluate("Array.from(document.querySelectorAll('img[data-fell]')).length")
    check('photos that cannot load fall back to the stand-in', fell > 0, fell)
    pg.click('.sample-bar a.tour-go'); pg.wait_for_timeout(1500); check('"See design 1" opens design 1', pg.url.rstrip('/').endswith('design-1') and has(pg, '.hero--split.hero--wide'))
    pg.click('.sample-bar a.tour-go'); pg.wait_for_timeout(1500); check('"See design 2" comes back', pg.url.rstrip('/').endswith('paterson-fire') and has(pg, '.house'))
    ctx.close()

    ctx, pg = page(); pg.goto(URL + '?tour'); pg.wait_for_timeout(1500); seen = []
    for i in range(10):
        seen.append(bay(pg) + ':' + pg.evaluate("(document.querySelector('.tour-focus')||{id:'end'}).id"))
        if has(pg, '[data-tour-next]'): pg.click('[data-tour-next]'); pg.wait_for_timeout(700)
    check('the tour walks from bay to bay', seen == ['home:top', 'home:help', 'firehouses:stations', 'join:join', 'people:chief', 'history:history', 'remember:remember', 'safety:safety', 'safety:partners', 'safety:end'], seen)
    ctx.close()

    HOUSES = ['hq', 'madison', 'hillcrest', 'lakeview', 'northside', 'riverside', 'southside']
    ctx, pg = page(); go(pg, '#stations')
    check('every firehouse card opens its own page', pg.evaluate("Array.from(document.querySelectorAll('.sta-go')).map(a => a.getAttribute('href')).join()") == ','.join('#house-' + h for h in HOUSES))
    pg.click('.sta-go[href="#house-northside"]'); pg.wait_for_timeout(800)
    check('clicking Northside opens its bay, under the Firehouses door', bay(pg) == 'house-northside' and pg.evaluate("document.querySelector('.bay:not([hidden]) .bay-nav a[aria-current]').textContent.indexOf('Firehouses') !== -1"))
    t = pg.inner_text('#house-northside')
    check('Northside: Central Dispatch at 111 Broadway, moving to Pennsylvania Ave.', '111 Broadway' in t and '163\u2013177 Pennsylvania Ave.' in t and 'The Voice Behind the Response' in t)
    looks = {}
    for h in HOUSES:
        go(pg, '#house-' + h); sec = '#house-' + h
        looks[h] = pg.evaluate("(s => { var e = document.querySelector(s); return [!!e && !e.closest('.bay').hidden, !!e.querySelector('.hs-sig'), !!e.querySelector('.sample-tag'), !!e.querySelector('.hs-pn'), e.querySelectorAll('.hs-time li').length] })(%s)" % json.dumps(sec))
    check('seven firehouse pages, each with its signature story, a Sample tag and a timeline', all(v[:4] == [True] * 4 and v[4] >= 5 for v in looks.values()), looks)
    go(pg, '#house-hq'); check('headquarters: the Chief\'s video frame and the four tour commanders', pg.locator('#house-hq .hs-video').count() == 1 and pg.locator('#house-hq .hs-tours .org-box').count() == 4)
    go(pg, '#house-riverside'); check('Riverside: the tiller', 'tiller' in pg.inner_text('#house-riverside .hs-sig'))
    go(pg, '#house-southside'); check('Southside: six training video frames', pg.locator('#house-southside .hs-videos .hs-video').count() == 6)
    go(pg, '#house-hillcrest'); check('Hillcrest: the patch and Engine 2 then and now', pg.locator('#house-hillcrest .hs-patch').count() == 1 and pg.locator('#house-hillcrest .hs-rigs li').count() == 5)
    pg.click('#house-hillcrest .hs-pn a:last-child'); pg.wait_for_timeout(700); check('next firehouse: Hillcrest leads to Lakeview', bay(pg) == 'house-lakeview')
    body = pg.evaluate("document.getElementById('app').textContent")
    check('no HazMat anywhere; Lakeview at 125 Trenton Ave.', 'HazMat' not in body and 'HM1' not in body and '125 Trenton Ave.' in pg.inner_text('#house-lakeview'))
    ctx.close()

    ctx, pg = page(); JS = open(__file__.replace('pat_b.py', 'contrast_js.txt')).read(); bad = []
    for h in ['', '#stations', '#apparatus', '#chief', '#officers', '#history', '#remember', '#safety', '#join'] + ['#house-' + h for h in HOUSES]:
        go(pg, h); bad += pg.evaluate(JS)
    check('every piece of text has readable contrast', not bad, bad[:4])
    pg.goto(URL + '?alert'); pg.wait_for_timeout(1500)
    check('weather alerts: the sample shows, for Paterson', pg.evaluate("(() => { var w = document.getElementById('wx'); return !!w && !w.hidden && w.textContent.indexOf('Sample alert') !== -1 && w.textContent.indexOf('Paterson') !== -1 })()"))
    ctx.close()

    ctx, pg = page(390, 844, device_scale_factor=2, has_touch=True, is_mobile=True); bad = []
    for h in ['', '#stations', '#apparatus', '#officers', '#history', '#remember', '#safety', '#join', '#contact'] + ['#house-' + h for h in HOUSES]:
        go(pg, h)
        if pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1"): bad.append(h)
    check('phone: no sideways scroll anywhere', not bad, bad)
    ctx.close(); b.close()
print('ALL PASS' if all(v for _, v in ok) else 'FAILURES: ' + ', '.join(n for n, v in ok if not v), '|', len(ok), 'checks | errors:', errs[:6])
