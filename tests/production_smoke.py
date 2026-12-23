import json, os
from playwright.sync_api import sync_playwright, expect
routes=['/','/about','/services','/projects','/process','/contact','/privacy','/terms']
metadata=json.load(open('src/data/seo.json'))
errors=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':800},reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    for path in routes:
        url='http://127.0.0.1:4173'+path
        response=page.request.get(url)
        raw=response.text()
        import html
        assert '<title>'+html.escape(metadata[path]['title'],quote=False)+'</title>' in raw,(path,raw[:600])
        page.goto(url,wait_until='networkidle')
        expect(page.locator('h1')).to_be_visible()
        assert page.title()==metadata[path]['title']
        assert page.locator('link[rel=canonical]').get_attribute('href')=='https://zenvixtechnologies.in'+path
        print('PASS static metadata and production browser route',path,flush=True)
    for path in ['/robots.txt','/sitemap.xml','/favicon.svg','/images/social-card.jpg','/images/solar-platform.svg','/images/school-erp.svg','/images/ai-chatbot.svg']:
        assert page.request.get('http://127.0.0.1:4173'+path).ok
    assert not errors,errors
    print('PASS production assets and console')
    browser.close()
