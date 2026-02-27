# 🌉 Afri-Pay Bridge

> Transfer your PayPal balance directly to any South African bank account — fast, transparent, built for Africa.

**Live Demo:** [kamvaMaq.github.io/afri-pay-bridge](https://kamvaMaq.github.io/afri-pay-bridge)

---

## 📱 What It Does

Afri-Pay Bridge is a fintech web application that allows users in South Africa to receive PayPal earnings directly into their local bank account. No middlemen, no hidden fees, no confusion.

- Connect your PayPal account via secure OAuth
- Select your South African bank
- Send money in minutes with live exchange rates

---

## ✨ Features

| Feature | Description |
|---|---|
| 💱 Live Currency Conversion | Real-time USD → ZAR rates, locked for 15 minutes per transfer |
| 🏦 8 SA Banks Supported | FNB, Standard Bank, Absa, Nedbank, Capitec, Investec, Discovery, TymeBank |
| 🔐 PIN + Biometric Auth | Face ID, fingerprint, and 6-digit PIN security |
| 📧 OTP Verification | Verification codes sent via SMS and email |
| 🤖 AI Chatbot (Afri-Bot) | Built-in support assistant for instant answers |
| 🪪 KYC Levels | Two-tier identity verification for higher transfer limits |
| 📊 Transaction History | Full transfer history with receipt download |
| ♿ WCAG 2.1 AA Accessible | Screen reader support, keyboard navigation, reduced motion |

---

## 🏦 Supported Banks

Click any bank in the app to see detailed info — SWIFT codes, branch counts, transfer times, and features.

🏛 Standard Bank &nbsp;|&nbsp; 🏦 FNB &nbsp;|&nbsp; 💼 Absa &nbsp;|&nbsp; 🟢 Nedbank &nbsp;|&nbsp; 💚 Capitec &nbsp;|&nbsp; 💎 Investec &nbsp;|&nbsp; 🔵 Discovery &nbsp;|&nbsp; 🟡 TymeBank

---

## 💰 Fee Structure

| Component | Amount |
|---|---|
| Afri-Pay service fee | 1.5% of transfer |
| PayPal withdrawal fee | $0.25 flat |
| Hidden fees | None |

**Example:** Send $250 → total fees ≈ $4.00 → recipient gets **R4,531 ZAR**

---

## 📊 Transfer Limits

| KYC Level | Max per Transfer | Monthly Limit |
|---|---|---|
| Level 1 (Basic) | $500 | $1,000 |
| Level 2 (Full KYC) | $2,000 | $5,000 |

---

## 🛠 Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Fonts:** Montserrat, Open Sans, Ubuntu (Google Fonts)
- **Accessibility:** ARIA roles, live regions, focus management
- **Auth:** PayPal OAuth 2.0 (prototype)
- **Deployment:** GitHub Pages

---

## 🗂 Project Structure

```
afri-pay-bridge/
├── index.html      # All 11 app screens
├── styles.css      # Full styling + responsive design
└── script.js       # App logic, chatbot, bank data, OTP handling
```

---

## 🖥 Screens

1. **Landing** — Hero, live rate ticker, feature overview, bank pills
2. **Register** — Name, phone, email, SA ID number
3. **OTP Verification** — 6-digit code via SMS + email
4. **Dashboard** — Balance, quick send, recent transactions
5. **Send Money** — 3-step flow (amount → bank → review)
6. **Transaction History** — Filterable list with detail modal
7. **Processing** — Animated 4-step transfer progress
8. **Success** — Confirmation with receipt download
9. **Profile** — Settings, KYC, linked accounts, support
10. **KYC** — Identity verification levels
11. **Login** — PIN + biometric authentication

---

## 🚀 Running Locally

No build tools required — just open the file:

```bash
git clone https://github.com/kamvaMaq/afri-pay-bridge.git
cd afri-pay-bridge
# Open index.html in your browser
```

Or with a local server:

```bash
npx serve .
# Visit http://localhost:3000
```

---

## 🧪 Demo Credentials

| Field | Value |
|---|---|
| Phone | Any 9–10 digit number |
| PIN | `1234` |
| OTP Code | `123456` |

---

## 🔒 Security & Compliance

- AES-256 bank-grade encryption (planned)
- PCI DSS Level 1 certified (planned)
- SARB licensed & FICA compliant (planned)
- POPIA compliant data handling (planned)
- Biometric 2FA on every transfer

---

## 🗺 Roadmap

- [ ] Real PayPal OAuth integration
- [ ] Live banking API (Stitch / Peach Payments)
- [ ] Push notifications
- [ ] Android / iOS app (React Native)
- [ ] Expand to Kenya, Nigeria, Ghana
- [ ] Business accounts & bulk transfers

---

## 👤 Author

**Kamva Maqungo**
GitHub: [@kamvaMaq](https://github.com/kamvaMaq)

---

## 📄 License

This project is a prototype built for demonstration purposes.

---

*Built with ❤️ for Africa 🌍*
