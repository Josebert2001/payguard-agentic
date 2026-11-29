import asyncio, json
from playwright.async_api import async_playwright

def sse(chunks):
    out = "".join("data: " + json.dumps(c) + "\n\n" for c in chunks) + "data: [DONE]\n\n"
    return out

def tool_call(name, args):
    return sse([{"model": "fake", "choices": [{"delta": {"tool_calls": [{"index": 0, "id": "call_" + name[:20], "type": "function", "function": {"name": name, "arguments": json.dumps(args)}}]}, "finish_reason": "tool_calls"}]}])

def text(t):
    return sse([{"model": "fake", "choices": [{"delta": {"content": t}, "finish_reason": "stop"}]}])

LOG = []
def brain(body):
    tools = [t["function"]["name"] for t in body.get("tools", [])]
    msgs = body["messages"]
    results = [m for m in msgs if m["role"] == "tool"]
    LOG.append((tools, len(results)))
    if "website_check_account" in tools:          # PayGuard's agent (in the market page, via bridge)
        if not results:
            return tool_call("website_check_account", {"accountNumber": "0000012345", "bank": "opay"})
        r = json.loads(results[-1]["content"])
        res = r.get("result", r)
        a = res["accounts"][0]
        return text(f"{res['verdictText']}: {a['bank']} {a['accountNumber']} has {a['reportCount']} reports ({', '.join(a['categories'])}), {a['totalReportedLoss']} reported lost.")
    if "payguard_account_check" in tools:         # Uyo Market's agent
        if len(results) == 0:
            return tool_call("website_get_market_state", {})
        if len(results) == 1:
            return tool_call("payguard_account_check", {"request": "Check OPay account 0000012345 before a buyer pays for a phone."})
        return text("PayGuard says: " + results[-1]["content"][:400] + " Don't pay this seller.")
    return text("ok")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 1200, "height": 1000})
        async def route(r):
            req = r.request
            if req.url.endswith("/models"):
                await r.fulfill(status=200, content_type="application/json", body=json.dumps({"data": [{"id": "alibaba/qwen3.8-flash"}]}))
            elif req.url.endswith("/chat/completions"):
                await r.fulfill(status=200, headers={"Content-Type": "text/event-stream", "Access-Control-Allow-Origin": "*"}, body=brain(json.loads(req.post_data)))
            else:
                await r.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*"}, body="")
        await ctx.route("https://api.otari.ai/**", route)
        pg = await ctx.new_page()
        logs = []
        pg.on("console", lambda m: logs.append(f"{m.type}: {m.text}"))
        await pg.goto("http://localhost:8081/", wait_until="networkidle"); await pg.wait_for_timeout(1000)
        await pg.fill("input[placeholder='Paste your API key']", "sk-test-fake")
        await pg.get_by_role("button", name="Save and start").click(); await pg.wait_for_timeout(1500); print("KEYSTATE:", (await pg.inner_text("#agent-app"))[:200].replace("\n"," | "))
        await pg.fill("#ns-input", "Is it safe to pay for the iPhone 13?")
        await pg.click("#agent-app button:has-text('Send')")
        try:
            await pg.wait_for_selector("#ns-msgs .ns-consent", timeout=15000)
        except Exception:
            print("CHAT:", (await pg.inner_text("#agent-app"))[-1500:]); print("LLM:", LOG); print("\n".join(logs)[-2000:])
            await pg.screenshot(path="/home/claude/tools/e2e-fail.png", full_page=True); raise SystemExit(1)
        await pg.locator("#assistant").screenshot(path="/home/claude/tools/e2e-consent.png")
        await pg.click("#ns-msgs .ns-consent button:has-text('Allow')")
        await pg.wait_for_function("document.querySelector('#ns-msgs').innerText.includes('PayGuard says')", timeout=30000)
        await pg.wait_for_timeout(800)
        msgs = await pg.inner_text("#ns-msgs")
        print(msgs[-900:])
        await pg.locator("#assistant").screenshot(path="/home/claude/tools/e2e-answer.png")
        print("LLM calls:", LOG)
        print("\n".join(l for l in logs if "error" in l.lower() and "Password" not in l)[:1500])
        await b.close()
asyncio.run(main())
