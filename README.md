# StLaurentAI — landing page (POC)

Live at https://stlaurentai.ca (GitHub Pages from `main`, DNS on Cloudflare: apex A/AAAA to GitHub Pages, `www` CNAME to `heri.github.io`, all DNS-only).

Single static page (`index.html`, no build step) to test demand for OpenAI-compatible inference hosted in Montréal: fast chat and agents (stlaurent-fast), French-first writing (stlaurent-fr), both with low or high reasoning, bring-your-own LoRA.

Open `index.html` in a browser. FR/EN toggle in the nav (`?lang=fr` / `?lang=en`; defaults to the browser language).

## Pilot

The pilot runs **Gemma 4 26B-A4B** on a **MacBook Pro**. It is a pilot setup, not the launch hardware.

| Stage | Hardware | Chat model |
| --- | --- | --- |
| Pilot | MacBook Pro | Gemma 4 26B-A4B |
| Launch (target) | Not final | `stlaurent-fast` → Qwen4-35B-A3B, `stlaurent-fr` → Gemma 4 31B |

The public page names no chip, vendor or memory size ("inference hardware"), so the pilot machine stays out of the site copy.

## Draft only

This page is for discussion with the team. Hardware, domain, legal claims (Law 25, PIPEDA, CLOUD Act), competitor comparisons, plan limits and pricing are not validated yet.

Placeholders to replace:
- `https://mtl.stlaurentai.ca/v1`: API endpoint (domain owned, endpoint not set up yet)
- `stlaurent-fast`, `stlaurent-fr`, `stlaurent-embed-m3`, `lora/<your-adapter>`: model IDs
- `CONFIG.endpoint` at the top of the `<script>`: the signup backend URL. Empty = demo mode, nothing is sent. Setup in [backend/README.md](backend/README.md).
