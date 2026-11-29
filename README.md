# PayGuard Account Check: an open agentic website

Check a Nigerian bank account number, or a seller's message, for scam signs **before you transfer**. Scam accounts can be reported, so the next person gets warned.

This is the open-agentic-web version of [PayGuard](https://github.com/Josebert2001/payguard), built for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/). It follows the [Worldwide Agentic Web MVP spec](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md):

- `payguard_account_check.network.json`: the agent network (generated from `payguard_account_check.hocon`).
- `runtime/`: runs the network in the browser (the agentify-website runtime, unchanged).
- The **Ask PayGuard** chat: visitors talk to the network. **⚙ AI model settings** is where they pick an LLM and key (BYOK).
- `site-actions.js`: the network calls the page's own functions (`website_*` tools).
- `bridge/`: **other agent websites can call PayGuard**. For example, a marketplace's assistant can check a seller's account before its buyer pays.

## What the assistant can do

| Action | Effect | What it does |
| --- | --- | --- |
| `get_site_state` | read | Today's date, banks, scam kinds, red flags, help steps and links, counts, the visitor's reports |
| `check_account` | read | Checks an account number against reports. Verdict: no reports, caution, or high risk (3+ reports = blocked, as in PayGuard) |
| `scan_message` | read | Runs PayGuard's engine on a chat or SMS: 13 red-flag rules, look-alike websites, 24 scam playbooks, 90 hand-reviewed Nigerian examples (English and Pidgin), and reported accounts. Gives a 0–100 score and Don't pay / Be careful / No scam signs |
| `show_check` | write | Shows a check in the page's result panel |
| `submit_report` | irreversible | Files a scam report after the visitor confirms in a dialog |

It declines honestly when asked for things the site can't do: name the account owner, freeze an account, recover money, or contact the bank or police.

**Shared with other agent sites (`bridge/bridge-actions.js`, `callerOrigins: "*"`):** `get_site_state`, `check_account` and `scan_message`. These are reads over the public demo reports only. A caller never gets a visitor's own reports and can never write.

## What changed from PayGuard

PayGuard needed Python, FastAPI, Docker and IBM Db2. This version runs entirely in the browser:

- `js/engine.js` is a line-by-line port of `src/domain/signals.py` and `src/domain/scoring.py`: same rules, weights, floors and thresholds (review at 35, block at 65).
- Db2 vector search is replaced by an in-browser cosine search over the same `local-hash-v1` features.
- `js/knowledge.js` is generated from PayGuard's `seed_data.py` and `data/handmade_all.csv` by `tools/export_knowledge.py`.
- Parity check: `node tools/heldout.mjs` gives the same score as the Python engine on PayGuard's held-out set. 5/10 scams flagged, 5/5 safe messages allowed.
- New: the account-number registry (the "Truecaller for account numbers" idea), the agent network, the site actions, the bridge for other agent sites and the BYOK chat.

## Demo data

The reports that ship with the site are **sample data on made-up account numbers that start with `0000`**. Reports a visitor adds are stored only in their browser (`localStorage`). Try:

- `0000012345` (OPay): 4 reports, high risk
- `0000445566` (Moniepoint): 3 reports, fake job fees
- `0000223344` (Kuda): 1 report, caution
- any other number: no reports. That never means the account is safe.

## Run it locally

From the [agentic-web](https://github.com/cognizant-ai-labs/agentic-web) repository root, with Node 22+:

```shell
node skills/agentify-website/scripts/serve_site.mjs <path-to-this-folder> --port 8080
```

Open http://127.0.0.1:8080/, then expand **⚙ AI model settings** and connect with Otari or OpenRouter, or paste a key. On localhost the runtime keeps the key in a cookie, so use a key with a low spending limit. When you're done, select **Delete setup** and close the tab.

Your messages, and the page data the assistant reads, go to the LLM provider you choose.

## Tests

```shell
node skills/agentify-website/scripts/build_network.mjs <folder>/payguard_account_check.hocon --manifest <folder>/agent-manifest.json --check
node --test "<folder>/tests/*.test.mjs"
node <folder>/tools/heldout.mjs
```

19 tests. They use the real runtime and the real page code, with a scripted model, and need no API key.

## Hosting and discovery

The site is static: GitHub Pages, Netlify or any host works. `_headers` (Netlify) sets the CORS and CSP headers the spec asks for. GitHub Pages already sends `Access-Control-Allow-Origin: *`.

**Network URL:** `https://<your-host>/payguard_account_check`. Other agent sites add it to their agent's `tools` and add your origin to their `allowed_peers`. Discovery files: `agent-mcp.json`, `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`.

## Limits

- Static hosting only, with the agentify-website copy of the nsdeploy runtime.
- `write` actions (`show_check`) run without a dialog. Only `submit_report` asks first.
- Demo reports are sample data, and new reports are per-browser. A real deployment needs a server with moderation and NDPA compliance.
- The LLM provider must allow CORS. The network file, including its instructions, is public.

Built by Sunday Robert (Josebert, JRsolvy), University of Uyo. MIT licence.

## Partner demo

[Uyo Market](../uyo-market) is a demo marketplace that is also an agentic website. Its assistant calls this network, after a consent card, before a buyer pays. `tools/e2e_two_sites.py` runs both sites in Chrome with a scripted LLM: the market's agent calls PayGuard's network, which runs `check_account` through PayGuard's bridge and returns the verdict.
