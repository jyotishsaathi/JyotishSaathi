# Jyotish Saathi – Deployment overview (all 3 products)

Read this first. It shows what you are launching, which links people will use, and which integration works where. The click-by-click steps are in `START-HERE.md`; every section below points to the step numbers.

---

## 1. What you are launching

| # | Product | Who uses it | Web address / store | Hosted on | Cost |
|---|---|---|---|---|---|
| 1 | **Brochure website** (landing page + policy pages) | Everyone who hears about the app: Instagram, ads, Razorpay and Google reviewers | `https://jyotishsaathi.in` | GitHub Pages (from the `website/` folder) | Free (domain on Hostinger, renews yearly) |
| 2 | **Browser app** | iPhone and iPad users, computers, Android users without Play | `https://jyotishsaathi.in/app/` | GitHub Pages (`website/app/`) | Free |
| 3 | **Android app** | Android phones | Google Play: `https://play.google.com/store/apps/details?id=com.jyotishsaathi.app` | Google Play (built by GitHub Actions from `app/`) | US $25 once |
| – | **Server** (login, payments, WhatsApp, AI, voice) | Used behind the scenes by 1, 2 and 3 | `https://jyotish-saathi-api.<your-subdomain>.workers.dev` | Cloudflare Workers | Free tier |

All three are built from **one project folder** on GitHub. When you push a change, the website and browser app update by themselves within a few minutes, and a new Android build is made for you to upload to Play.

```
                 ┌──────────── GitHub (one repository) ────────────┐
                 │  website/        → Brochure  jyotishsaathi.in   │
                 │  website/app/    → Browser app  /app/            │
                 │  app/            → Android .aab → Google Play    │
                 │  backend/        → Server on Cloudflare          │
                 └──────────────────────────────────────────────────┘
   Brochure ──┐
   Browser ───┼──► Server ──► WhatsApp Cloud API (login, daily rashifal)
   Android ───┘          ├──► Razorpay (browser payments)
                         ├──► Google Play Billing (Android payments)
                         ├──► Claude AI (palm, AI Jyotishi, reports, match)
                         └──► Google Text-to-Speech (Indian voice)
```

---

## 2. Which integration works where

| Integration | Brochure website | Browser app (iPhone, computer) | Android app | Set up in |
|---|---|---|---|---|
| WhatsApp **chat button** ("Rashifal on WhatsApp") | ✅ green button, bottom right | ✅ More → WhatsApp | ✅ More → WhatsApp | Step 9 + set `whatsappNumber` (Step 11) |
| WhatsApp **login** | – | ✅ | ✅ | Step 9 |
| **Daily 7 am WhatsApp rashifal** (Premium) | – | ✅ | ✅ | Step 10 |
| WhatsApp **share** (kundli, rashifal, palm cards) | – | ✅ | ✅ | Nothing to set up |
| **Razorpay** (UPI, cards, net banking) | – (policy pages are what Razorpay checks) | ✅ all payments | – (Google doesn't allow it in Play apps) | Step 21 |
| **Google Play Billing** | – | – | ✅ all payments | Step 22 |
| Premium works on **both** web and Android | – | ✅ | ✅ | Same WhatsApp number logs in to both; the server remembers Premium |
| **AI** (palm reading, AI Jyotishi, Life Report, match) | – | ✅ | ✅ | Step 7 |
| **Indian voice** | – | ✅ | ✅ | Step 8 |
| **Ask Saathi chat** + question packs (₹15 / ₹29 / ₹49) | – | ✅ Razorpay | ✅ Play Billing | Steps 21, 22 (`questions_2/5/10`) |
| **Phone notifications** (rashifal, vrat reminders) | – | – (WhatsApp instead) | ✅ | Nothing to set up |
| **Home-screen widget** | – | – | ✅ | Nothing to set up |
| **Add to Home Screen** | – | ✅ iPhone: Share → Add to Home Screen; Android/computer: Install | – | Nothing to set up |
| **Support email** `support@jyotishsaathi.in` (free forwarding via ImprovMX) | ✅ footer and contact page | ✅ | ✅ Play listing | Step 5C |
| Privacy, terms, refund, contact, delete-account pages | ✅ | linked | linked in Play | Step 4 |

---

## 3. Deploy in this order

| Order | What | Steps in START-HERE.md | Time | You know it worked when |
|---|---|---|---|---|
| 1 | GitHub account and project upload | 1–3 | 30 min | You see the folders (including `.github`) on github.com |
| 2 | **Brochure website + browser app** (GitHub DNS records in Hostinger, free email forwarding) | 4–5 | 30 min + up to 24 h for HTTPS | `https://jyotishsaathi.in` and `/app/` open with the 🔒 padlock; mail to support@ reaches Gmail |
| 3 | Server | 6 | 30 min | `your server/api/health` shows `"ok":true` |
| 4 | AI and voice | 7–8 | 30 min | health shows `palmAI` and `indianVoice` true |
| 5 | WhatsApp *(can wait until your business number is ready)* | 9–10 | 1 h + Meta approval | You send "Rashifal" to your number and get a reply; health shows `whatsappLogin` true |
| 6 | App settings and first Android build | 11–14 | 1 h | The test APK opens on your phone and every item in the Step 14 list works |
| 7 | Play Console and closed test | 15–20 | 2 h + 1–3 days of checks | Testers get the opt-in link |
| 8 | Payments: Razorpay (web) and Play Billing (Android) | 21–22 | 1–2 h + Razorpay KYC (2–5 days) | Test payments turn the 👑 on in both the browser app and Android |
| 9 | 14 days of testing, then production | 24–25 | 14–21 days | Google emails that the app is live |
| 10 | Link everything | 26 | 15 min | Website Play button works, bios updated |

**The brochure website and browser app go live at order 2**, so you can share `jyotishsaathi.in` and iPhone users can start using the app long before the Play app is approved. Free features work straight away. Login, Premium and payments switch on as you finish orders 3, 5 and 8.

---

## 4. Every place you type your details

| File (edit on github.com with ✏️) | Setting | Value | When |
|---|---|---|---|
| `website/privacy-policy.html`, `terms.html`, `refund-policy.html`, `contact.html`, `delete-account.html` | `[YOUR …]` placeholders | Your name, WhatsApp number, city and state | Step 4 |
| `source/config.js` | `apiBase` | your server address | Step 11 |
| `source/config.js` | `whatsappNumber` | e.g. `919876543210` | Step 11 (after Step 9) |
| `website/index.html` (brochure) | `whatsappNumber` | the same number, e.g. `919876543210` (shows the green WhatsApp button) | after Step 9 |
| `website/index.html` (brochure) | `playStoreUrl` | the Play link | Step 26 |
| `source/config.js` | `appLink` | the Play link | Step 26 |
| `backend/wrangler.toml` | `DAILY_TEMPLATE` | `daily_rashifal` | Step 10 |
| GitHub → Settings → Secrets → Actions | all keys and passwords (list in START-HERE.md, "Every GitHub secret in one place") | — | Steps 3, 6–9, 21–23 |

**Prices** live in three places and must match: `source/config.js`, `backend/wrangler.toml`, and Play Console products. They are already set to the same values, so only change them together.

| Product | Price | Play product ID |
|---|---|---|
| Premium monthly / yearly | ₹99 / ₹499 | `premium_monthly` / `premium_yearly` |
| Parivaar monthly / yearly | ₹149 / ₹799 | `parivaar_monthly` / `parivaar_yearly` |
| Year-ahead report | ₹99 | `report_year` |
| Shubh muhurat list | ₹51 | `muhurat_pack` |
| All baby names | ₹49 | `naamkaran_full` |
| Gift Premium 1 month / 1 year | ₹99 / ₹499 | `gift_month` / `gift_year` |
| Ask Saathi 2 / 5 / 10 questions | ₹15 / ₹29 / ₹49 | `questions_2` / `questions_5` / `questions_10` |

---

## 5. Final go-live check (all 3)

**Brochure website – `https://jyotishsaathi.in`**
- [ ] Opens with the 🔒 padlock on phone and computer; Hindi / English switch works
- [ ] On an iPhone, the main button says "📱 iPhone पर खोलें" and opens the browser app
- [ ] On Android, the Google Play button opens the Play listing (after Step 26)
- [ ] Green WhatsApp button opens your business chat with "Rashifal" typed, and you get the reply
- [ ] Footer links open: privacy, terms, refund, contact, delete account; your name and number are filled in

**Browser app – `https://jyotishsaathi.in/app/`**
- [ ] iPhone Safari: log in with WhatsApp, make a kundli, ask Saathi, then Add to Home Screen and open from the icon
- [ ] Computer (Chrome or Edge): same checks
- [ ] Buy Premium with Razorpay (test: UPI `success@razorpay`); the 👑 turns on
- [ ] Buy a question pack; the question count goes up

**Android app – Google Play**
- [ ] Installed from Play (or the opt-in link), WhatsApp login works
- [ ] Buy Premium with a licence-tester account; the 👑 turns on
- [ ] Log in with the **same** WhatsApp number in the browser app: Premium shows there too
- [ ] Notifications and the home-screen widget work

**Server – `your server/api/health`**
- [ ] `whatsappLogin`, `palmAI`, `indianVoice`, `razorpay`, `playBilling`, `dailyWhatsApp` are all `true`

---

## 6. Your files

| File | What it is |
|---|---|
| `JyotishSaathi-Project.zip` | The whole project: brochure website, browser app, Android app, server, store graphics and guides. Put it on GitHub (Step 2) |
| `START-HERE.md` | The full click-by-click guide (26 steps) |
| `DEPLOYMENT-OVERVIEW.md` | This page |
| `COSTS-AND-PLANS.md` | Total cost, profit and break-even, and the full Free vs Paid list |
| `FEATURES-AND-SETTINGS.md` | How each feature works and which setting controls it (inside the project) |
| `store-assets/store-listing.md` | Play listing text and every Play form answer (inside the project) |
| `Store-Graphics.zip` | Play icon, feature graphic and 8 screenshots |
| `SIGNING-KEY-KEEP-SAFE.zip` | Android signing key. **Never upload it to GitHub.** Keep copies on Google Drive and a pen drive |

**Why there's no App Store app:** an iPhone App Store app needs an Apple Developer account (US $99 a year), a Mac to build it, and Apple's review. Apple also takes 15–30% of in-app payments. The browser app gives iPhone users the same features with Razorpay and no Apple fee. If you want a real App Store app later, it can be built from the same project.
