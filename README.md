# Sovereign Québec AI — landing page (POC)

Single static page (`index.html`, no build step) to test demand for OpenAI-compatible inference hosted in Montréal: 24B bilingual chat, 70B reasoning, bring-your-own LoRA.

Open `index.html` in a browser. FR/EN toggle in the nav (`?lang=fr` / `?lang=en`; defaults to the browser language).

## Draft only

This page is for discussion with the team. Hardware, domain, legal claims (Law 25, PIPEDA, CLOUD Act), competitor comparisons, plan limits and pricing are not validated yet.

Placeholders to replace:
- `https://mtl.sovereign.qc/v1`: API domain (we don't own one yet)
- `sovereign-fast-24b`, `sovereign-fr-70b`, `sovereign-embed-m3`, `lora/<your-adapter>`: model IDs
- `CONFIG.endpoint` at the top of the `<script>`: the signup backend URL. Empty = demo mode, nothing is sent. Setup in [backend/README.md](backend/README.md).
