# Jyotish Saathi

Vedic astrology app in Hindi and English: Kundli, daily Rashifal, Panchang, Ask Saathi, palm reading, Kundli Milan, festivals and mantras.

- Website: https://jyotishsaathi.in
- Browser app (iPhone, computers): https://jyotishsaathi.in/app/
- Android app: Google Play (Jyotish Saathi: Kundli & Rashifal)

## For the owner
Start with `DEPLOYMENT-OVERVIEW.md`, then follow `START-HERE.md` step by step.
Costs and the Free vs Paid list are in `COSTS-AND-PLANS.md`; every feature and setting is in `FEATURES-AND-SETTINGS.md`.

| Folder | What it is |
|---|---|
| `source/` | App code. `source/config.js` holds the settings you edit |
| `website/` | Cover website, policy pages and the browser app (`website/app/`) |
| `app/` | Android app (built by GitHub Actions) |
| `backend/` | Server on Cloudflare (login, payments, WhatsApp, AI) |
| `store-assets/` | Play Store graphics and listing text |
| `.github/workflows/` | Automations: Publish website, Build Android app, Deploy login server |

Never upload the signing key (SIGNING-KEY-KEEP-SAFE) to this repository.
