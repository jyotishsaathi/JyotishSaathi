\# 🔮 Jyotish Saathi



> Vedic astrology companion: kundli, daily rashifal, palm reading, and AI-guided Jyotishi chat, on the web, Android, and WhatsApp.



🌐 \*\*Website:\*\* https://jyotishsaathi.com

📱 \*\*Browser app:\*\* https://jyotishsaathi.com/app/

🤖 \*\*Android app:\*\* https://play.google.com/store/apps/details?id=com.jyotishsaathi.app

📧 \*\*Support:\*\* support@jyotishsaathi.com



\---



\## 📑 Contents



\- \[What's inside](#-whats-inside)

\- \[Products](#-products)

\- \[Features](#-features)

\- \[Pricing](#-pricing)

\- \[Setup](#-setup)

\- \[Security](#-security)

\- \[Contact](#-contact)



\---



\## 🗂️ What's inside



| Folder | Purpose |

|---|---|

| `website/` | Brochure site and policy pages (GitHub Pages) |

| `website/app/` | Browser app |

| `app/` | Android app, built by GitHub Actions for Google Play |

| `source/` | Shared app settings (`config.js`) |

| `backend/` | Server on Cloudflare Workers |

| `store-assets/` | Play Store listing text and graphics |

| `.github/workflows/` | Automated builds and deploys |



\---



\## 🧭 Products



| # | Product | Where | Cost |

|---|---|---|---|

| 1 | Brochure website | `jyotishsaathi.com` | Free |

| 2 | Browser app | `jyotishsaathi.com/app/` | Free |

| 3 | Android app | Google Play | Free |

| – | Server | Cloudflare Workers | Free tier |



\---



<details>

<summary><b>✨ Features</b> (click to expand)</summary>



\- 🪐 Kundli (birth chart)

\- 🌅 Daily rashifal, delivered on WhatsApp at 7 am (Premium)

\- ✋ Palm reading (AI)

\- 🕉️ AI Jyotishi chat

\- 📜 Life Report and year-ahead report

\- 💞 Kundli match

\- 🗣️ Indian-language voice

\- 📅 Shubh muhurat list and vrat reminders

\- 🍼 Baby name suggestions

\- 💬 Ask Saathi chat with question packs

\- 🏠 Android home-screen widget



</details>



<details>

<summary><b>💰 Pricing</b> (click to expand)</summary>



| Product | Price |

|---|---|

| Premium monthly / yearly | ₹99 / ₹499 |

| Parivaar monthly / yearly | ₹149 / ₹799 |

| Year-ahead report | ₹99 |

| Shubh muhurat list | ₹51 |

| All baby names | ₹49 |

| Gift Premium (1 month / 1 year) | ₹99 / ₹499 |

| Ask Saathi 2 / 5 / 10 questions | ₹15 / ₹29 / ₹49 |



Prices are set in `source/config.js`, `backend/wrangler.toml`, and the Play Console. Change all three together.



</details>



<details>

<summary><b>🔌 Integrations</b> (click to expand)</summary>



\- \*\*WhatsApp:\*\* login, daily rashifal, and the chat button

\- \*\*Razorpay:\*\* payments on the web app

\- \*\*Google Play Billing:\*\* payments on Android

\- \*\*Claude AI:\*\* palm reading, AI Jyotishi, reports, and match

\- \*\*Google Text-to-Speech:\*\* Indian-language voice



</details>



\---



\## ⚙️ Setup



1\. Clone the repo.

2\. Edit `source/config.js` and set `apiBase` (your server address) and `whatsappNumber`.

3\. Set the server and payment keys as GitHub Actions secrets (Settings → Secrets and variables → Actions).

4\. Push to `main`. The website and browser app update automatically.

5\. Build the Android app through GitHub Actions and upload it to Google Play.



<details>

<summary><b>🩺 Check the server</b></summary>



Open `<your-server>/api/health`. These should all be `true`: `whatsappLogin`, `palmAI`, `indianVoice`, `razorpay`, `playBilling`, `dailyWhatsApp`.



</details>



\---



\## 🔒 Security



\- Never commit signing keys, `.jks`/`.keystore` files, or API keys.

\- Keep the Android signing key backed up somewhere safe, outside this repo.



\---



\## 📬 Contact



\- Support: support@jyotishsaathi.com

\- Website: https://jyotishsaathi.com

