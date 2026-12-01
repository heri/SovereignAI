# Sovereign Québec AI — landing page (POC)

Single static page (`index.html`, no build step) to test demand for OpenAI-compatible inference hosted in Montréal: 24B bilingual chat, 70B reasoning, bring-your-own LoRA.

Open `index.html` in a browser. FR/EN toggle in the nav (`?lang=fr` / `?lang=en`; defaults to the browser language).

## Draft only

This page is for discussion with the team. Hardware, domain, legal claims (Law 25, PIPEDA, CLOUD Act), plan limits and pricing are not validated yet.

Placeholders to replace:
- `https://mtl.sovereign.qc/v1`: API domain (we don't own one yet)
- `qc-chat-24b`, `qc-reason-70b`, `lora/<your-adapter>`: model IDs
- `CONFIG` at the top of the `<script>`: `spotsTaken` (real waitlist count) and `endpoint` (POST `{email, building, lang}`). With `endpoint` empty, the form only shows the confirmation and sends nothing.
