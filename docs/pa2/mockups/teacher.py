import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 390, 'height': 780}, device_scale_factor=2)
        await pg.goto('file:///home/claude/src/repo/prototype/index.html')
        await pg.click('[data-act=authmode][data-v=register]')
        await pg.fill('#name','T'); await pg.fill('#email','t@example.com'); await pg.fill('#pass','secret123')
        await pg.click('#authForm button[type=submit]'); await pg.wait_for_timeout(200)
        await pg.fill('#pname','Teacher'); await pg.click('[data-act=onb1next]'); await pg.wait_for_timeout(200)
        await pg.fill('#income','150000'); await pg.fill('#e-housing','100000')
        await pg.click('[data-act=onb2next]'); await pg.wait_for_timeout(200)
        await pg.click('[data-act=go][data-v=profile]'); await pg.wait_for_timeout(200)
        await pg.click('[data-act=role][data-v=teacher]'); await pg.wait_for_timeout(200)
        await pg.click('[data-act=go][data-v=group]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='08_teacher.png')
        await b.close()
asyncio.run(main())
