# 🧵 NeedleDesk — Tailor Order Manager

> A web-based order management system built for local tailoring shops to digitize their entire workflow.

**Live Demo:** https://pragatidhanaraj.github.io/Needledesk/  
**Built by:** Pragati Dhanaraj | BCA 2nd Year  
**Program:** Build-to-Learn Summer Internship 2026 | FACE Prep Campus

---

## 📌 Problem Statement

Local tailoring shops in Karur manage all orders verbally or in rough notebooks. This causes:
- Missed due dates → customers arrive before order is ready
- Lost measurement records → customers have to re-measure
- Payment confusion → no record of who paid advance or owes balance
- No bill given to customer → disputes and loss of trust

---

## ✅ Solution

NeedleDesk is a web app that digitizes the entire order management process for small tailoring shops. The tailor enters each order in 2 minutes and the app handles everything else.

---

## ✨ Features

1. **New Order Entry** — Customer details, measurements, price, advance, due date
2. **Auto-generated PDF Bill** — Professional bill with order ID, measurements, balance due
3. **Dashboard** — Live view of due today, overdue, upcoming and completed orders
4. **WhatsApp Reminder** — One-click pre-filled message with PDF bill to customer
5. **Payment Tracker** — Track pending balances and completed payments
6. **🤖 AI Price Estimator** — Suggests market price based on garment type and measurements (Karur 2026 rates)

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend framework |
| React Router DOM | Page navigation |
| Firebase Firestore | Cloud database backend |
| jsPDF | PDF bill generation |
| CSS Variables | Custom design system |

---

## 🤖 AI Feature

NeedleDesk includes an AI-based price estimation engine that:
- Analyses garment type (Blouse, Churidar, Lehenga etc.)
- Considers measurement complexity (number of measurements entered)
- Suggests a price range based on current Karur 2026 market rates
- Provides tips on design additions that affect pricing

---

## 📊 Impact

| Before NeedleDesk | After NeedleDesk |
|---|---|
| Orders managed verbally | All orders saved digitally |
| No bills given | Professional PDF bill for every order |
| Missed due dates | Dashboard alerts for due today and overdue |
| Payment confusion | Clear pending balance tracker |
| No customer follow-up | One-click WhatsApp reminder |

---

## 🚀 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/PragatiDhanaraj/Needledesk.git

# Go into the project folder
cd Needledesk

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:5173
```

---

## 🔥 Firebase Setup

1. Go to https://firebase.google.com
2. Create a project named `needledesk`
3. Add a Web app and copy the config
4. Open `src/firebase.js` and replace the config
5. Enable Firestore Database in test mode

---

## 🤖 AI Tools Used

| Tool | How it was used |
|---|---|
| Claude (Anthropic) | Code structure suggestions, component logic, PDF layout design |
| AI Price Estimator (built-in) | Custom rule-based engine for garment price suggestions based on Karur market rates |

All code was reviewed, understood, and customized by the student.

---

## 📁 Project Structure

```
src/
  components/
    Sidebar.jsx        — Navigation sidebar
    OrderCard.jsx      — Reusable order card with actions
    Toast.jsx          — Notification system
  context/
    OrderContext.jsx   — Firebase data management
  pages/
    Dashboard.jsx      — Main dashboard with stats
    NewOrder.jsx       — Order entry form + bill preview
    Orders.jsx         — All orders with search and filter
    Payments.jsx       — Payment tracker
    BillPreview.jsx    — Bill viewer and PDF download
  utils/
    pdfGenerator.js    — jsPDF bill generation
  firebase.js          — Firebase configuration
```

---

*NeedleDesk | FACE Prep Campus | Build-to-Learn Summer Internship 2026*
