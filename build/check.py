import sys,asyncio
from playwright.async_api import async_playwright
async def main(pages):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":400,"height":800})
        errs=[]
        pg.on("pageerror",lambda e: errs.append(str(e)))
        pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        for u in pages:
            errs.clear()
            await pg.goto("file://"+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","site",u)))
            if "kids" in u or "teens" in u:
                n=await pg.locator(".lvl").count()
                await pg.locator(".lvl").first.click()
                # answer all scenarios by clicking best choice
                for _ in range(6):
                    btns=pg.locator(".choice:not([disabled])")
                    if await btns.count()==0: break
                    # find best via data
                    while not await pg.locator(".fb.good").count():
                        await pg.locator(".choice:not([disabled])").first.click()
                    nx=pg.locator("#fb .btn")
                    if await nx.count(): await nx.click()
                txt=(await pg.locator("#sc").inner_text())[:80]
                print(u,"levels",n,"|",txt.replace("\n"," "))
            print(u,"errors:",errs or "none")
        await b.close()
asyncio.run(main(sys.argv[1:]))
