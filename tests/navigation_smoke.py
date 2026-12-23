import os
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1280,'height':800},reduced_motion='reduce')
 page.goto('http://127.0.0.1:4173/')
 for label,path in [('About','/about'),('Services','/services'),('Projects','/projects'),('Process','/process'),('Home','/')]:
  page.locator('nav').get_by_role('link',name=label,exact=True).click();expect(page).to_have_url('http://127.0.0.1:4173'+path);expect(page.locator('h1')).to_be_visible()
 page.locator('header').get_by_role('link',name='Contact us').click();expect(page).to_have_url('http://127.0.0.1:4173/contact')
 for label,path in [('Privacy policy','/privacy'),('Terms & conditions','/terms')]:
  page.locator('footer').get_by_role('link',name=label,exact=True).click();expect(page).to_have_url('http://127.0.0.1:4173'+path)
 page.locator('header').get_by_role('link',name='Zenvix Technologies home').click();expect(page).to_have_url('http://127.0.0.1:4173/')
 for path,count in [('/services',13),('/projects',3)]:
  page.goto('http://127.0.0.1:4173'+path)
  if path=='/services':
   assert page.locator('.service-row-icon svg').count()==count
   for i in range(count):
    page.goto('http://127.0.0.1:4173/services');card=page.locator('.service-row').nth(i);title=card.locator('h3').inner_text();card.get_by_role('link').click();expect(page.locator('[name=service]')).to_have_value(title)
  else:
   for i in range(count):
    page.goto('http://127.0.0.1:4173/projects');card=page.locator('.project-list article').nth(i);title=card.locator('h3').inner_text();card.get_by_role('link',name='Request a demo').click();expect(page.locator('[name=service]')).to_have_value('Product demo');assert title in page.locator('[name=message]').input_value()
 page.set_viewport_size({'width':390,'height':844});page.goto('http://127.0.0.1:4173/');page.get_by_role('button',name='Open menu').click();page.keyboard.press('Escape');expect(page.get_by_role('button',name='Open menu')).to_be_visible()
 print('PASS all main links, footer legal links, logo, 13 service CTAs/icons, 3 demo CTAs, mobile Escape')
 b.close()
