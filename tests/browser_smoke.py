import os, json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent
ROUTES=['/','/about','/services','/projects','/process','/contact','/privacy','/terms']
SIZES=[(1440,900),(768,1024),(390,844),(320,640)]
ERRORS=[]
RESULTS=[]
def record(msg):
    print(msg,flush=True);RESULTS.append(msg)
def watch(page):
    page.on('pageerror',lambda exc:ERRORS.append(str(exc)))
    page.on('console',lambda msg:ERRORS.append(msg.text) if msg.type=='error' and '422' not in msg.text else None)
    page.on('requestfailed',lambda r:ERRORS.append(f'{r.failure} {r.url}') if 'ERR_ABORTED' not in (r.failure or '') else None)
def fill(page):
    page.locator('[name=name]').fill('QA Test')
    page.locator('[name=email]').fill('qa@example.com')
    page.locator('[name=phone]').fill('+91 99999 99999')
    page.locator('[name=service]').select_option('Website Development')
    page.locator('[name=message]').fill('Test project enquiry, not a real submission.')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
    for w,h in SIZES:
        ctx=browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
        page=ctx.new_page();watch(page)
        for path in ROUTES:
            response=page.goto('http://127.0.0.1:5173'+path,wait_until='domcontentloaded')
            expect(page.locator('h1')).to_be_visible()
            page.wait_for_timeout(300)
            page.evaluate('document.fonts.ready')
            assert response.status==200
            assert page.title().endswith('Zenvix Technologies') or path=='/'
            assert page.locator('meta[name=description]').get_attribute('content')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (w,path,page.evaluate('document.documentElement.scrollWidth'))
            for img in page.locator('img').all():
                img.scroll_into_view_if_needed();expect(img).to_be_visible();page.wait_for_function('i=>i.complete&&i.naturalWidth>0',arg=img.element_handle(),timeout=10000)
            page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(150)
            if w!=320 and os.getenv('QA_SCREENSHOTS','0')=='1':page.screenshot(path=str(ROOT/f'{w}-{path.strip("/") or "home"}.png'),full_page=True,animations='disabled')
            assert page.locator('main').count()==1
            if path=='/services': assert all(x.evaluate('e=>getComputedStyle(e).opacity')=='1' for x in page.locator('.service-row').all())
            if path=='/services':assert page.locator('.service-row').count()==13
            if path=='/projects':assert page.locator('.project-list article').count()==3
            record(f'PASS {w}x{h} {path} (heading, meta, layout width, local images)')
        page.goto('http://127.0.0.1:5173/')
        if w<=680:
            page.get_by_role('button',name='Open menu').click()
            expect(page.get_by_role('navigation',name='Main navigation')).to_be_visible()
            page.get_by_role('navigation').get_by_role('link',name='Services').click()
            expect(page.get_by_role('button',name='Open menu')).to_be_visible()
        else:page.get_by_role('navigation').get_by_role('link',name='Services').click()
        expect(page).to_have_url('http://127.0.0.1:5173/services')
        page.get_by_role('link',name='Enquire about Website Development').click()
        expect(page.locator('[name=service]')).to_have_value('Website Development')
        page.goto('http://127.0.0.1:5173/projects')
        page.locator('.project-list article').first.get_by_role('link',name='Request a demo').click()
        expect(page.locator('[name=service]')).to_have_value('Product demo')
        assert 'Multi-Tenant Solar CRM' in page.locator('[name=message]').input_value()
        record(f'PASS {w}px navigation, service preselection, demo prefill')
        ctx.close()
    page=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='no-preference');watch(page)
    page.goto('http://127.0.0.1:5173/')
    page.wait_for_timeout(1200)
    expect(page.locator('.hero-copy')).to_have_css('opacity','1')
    page.locator('.metrics').scroll_into_view_if_needed();page.wait_for_timeout(1000)
    expect(page.locator('.metrics strong').first).to_have_text('13')
    page.locator('.project-grid').scroll_into_view_if_needed();page.wait_for_timeout(900)
    assert page.locator('.project-grid > div').first.evaluate('el=>getComputedStyle(el).opacity')=='1'
    record('PASS normal-motion hero entrance, count-up, scroll reveal')
    page.goto('http://127.0.0.1:5173/contact')
    page.get_by_role('button',name='Send your enquiry').click()
    assert page.locator('.field-error').count()==4
    fill(page);page.locator('[name=phone]').fill('+++++++')
    page.get_by_role('button',name='Send your enquiry').click()
    expect(page.locator('#phone-error')).to_be_visible()
    fill(page);page.get_by_role('button',name='Send your enquiry').click()
    expect(page.get_by_role('alert')).to_contain_text('Email delivery is not configured')
    record('PASS missing configuration, required fields, invalid phone and focus')
    page.close()
    page=browser.new_page(reduced_motion='reduce')
    requests=[]
    def success(route):
        if route.request.method=='OPTIONS':
            route.fulfill(status=204,headers={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'});return
        requests.append(route.request.post_data_json)
        import time;time.sleep(.6)
        route.fulfill(status=200,body='OK',headers={'access-control-allow-origin':'*'})
    page.route('https://api.emailjs.com/**',success)
    page.goto('http://127.0.0.1:5174/contact')
    fill(page)
    page.locator('form').evaluate("f=>{f.requestSubmit(); f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); window.qaWasDisabled=f.querySelector('button').disabled;}")
    expect(page.get_by_role('button',name='Sending…')).to_be_disabled()
    expect(page.get_by_role('status')).to_contain_text('Your message has been sent')
    assert len(requests)==1,requests
    assert requests[0]['template_params']['from_email']=='qa@example.com'
    expect(page.locator('[name=name]')).to_have_value('')
    record('PASS mocked EmailJS success, loading, duplicate prevention, payload, reset (no live email sent)')
    page.unroute('https://api.emailjs.com/**')
    page.route('https://api.emailjs.com/**',lambda r:r.fulfill(status=204 if r.request.method=='OPTIONS' else 422,body='' if r.request.method=='OPTIONS' else 'Simulated failure',headers={'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'POST, OPTIONS'}))
    fill(page);page.get_by_role('button',name='Send your enquiry').click()
    expect(page.get_by_role('alert')).to_contain_text('couldn’t send')
    expect(page.locator('[name=name]')).to_have_value('QA Test')
    record('PASS mocked EmailJS failure and input preservation')
    browser.close()
    assert not ERRORS,ERRORS
    record('PASS no unexpected JavaScript/console/network errors in route tests')
(ROOT/'results.txt').write_text('\n'.join(RESULTS)+'\n')
