import sys, asyncio
from playwright.async_api import async_playwright
URL = 'file://' + sys.argv[1]
OUT = sys.argv[2]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 390, 'height': 780}, device_scale_factor=2)
        await pg.goto(URL)
        async def shot(n): await pg.screenshot(path=f'{OUT}/{n}.png')
        await pg.click('[data-act=authmode][data-v=register]')
        await pg.fill('#name', 'Aigerim Test'); await pg.fill('#email', 'test@example.com'); await pg.fill('#pass', 'secret123')
        await shot('01_register')
        await pg.click('#authForm button[type=submit]')
        await pg.wait_for_timeout(300); await shot('02_avatar')
        await pg.fill('#pname', 'Aigerim'); await pg.click('[data-act=onb1next]')
        await pg.wait_for_timeout(300)
        await pg.fill('#income', '150000')
        for k,v in [('housing','45000'),('food','35000'),('transport','8000'),('phone','4000'),('other','8000')]:
            await pg.fill(f'#e-{k}', v)
        await pg.fill('#savings', '0'); await pg.fill('#debt', '0')
        await pg.locator('#income').dispatch_event('input')
        await shot('03_finances')
        await pg.click('[data-act=onb2next]'); await pg.wait_for_timeout(300); await shot('04_home')
        await pg.click('[data-act=start] >> nth=0'); await pg.wait_for_timeout(300); await shot('05_scenario')
        await pg.click('[data-act=choose] >> nth=1'); await pg.wait_for_timeout(300); await shot('06_feedback')
        for _ in range(6):
            if await pg.locator('[data-act=choose]').count() == 0 and await pg.locator('[data-act=next]').count() == 0: break
            if await pg.locator('[data-act=next]').count(): await pg.click('[data-act=next]')
            elif await pg.locator('[data-act=choose]').count(): await pg.click('[data-act=choose] >> nth=0')
            await pg.wait_for_timeout(200)
        await shot('07_result')
        # teacher view
        if await pg.locator('[data-act=role][data-v=teacher]').count() == 0:
            await pg.click('[data-act=go][data-v=profile]') if await pg.locator('[data-act=go][data-v=profile]').count() else None
        await pg.wait_for_timeout(200)
        if await pg.locator('[data-act=role][data-v=teacher]').count():
            await pg.click('[data-act=role][data-v=teacher]'); await pg.wait_for_timeout(200)
            await pg.evaluate("route='group'; render()")
            await pg.wait_for_timeout(300); await shot('08_teacher')
        await b.close()
asyncio.run(main())
