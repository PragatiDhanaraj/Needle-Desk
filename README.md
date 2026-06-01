# Needle desk — Tailor Order Manager
Build-to-Learn Summer Internship 2026 | BCA 2nd Year

## Problem Statement
Local tailoring shops manage all orders verbally or in rough notebooks.
This causes missed due dates, lost measurements, payment confusion, and no bills given to customers.

StitchTrack is a web app that digitizes the entire order management process for small tailoring shops.

## Features
1. New Order Entry — Customer details, measurements, price, advance, due date
2. Auto-generated Bill — Printable PDF bill with order ID, measurements, balance due
3. Dashboard — Live view of due today, overdue, and upcoming orders
4. WhatsApp Reminder — One-click pre-filled message to customer
5. Payment Tracker — Track pending balances and completed payments

## Tech Stack
- Frontend: React + Vite
- Routing: React Router DOM
- PDF Generation: jsPDF
- Storage: localStorage (replace with Firebase for production)
- Hosting: Vercel / Firebase Hosting (free)

## How to Run Locally

### Prerequisites
- Node.js (v18 or above)
- npm

### Steps
1. npm install
2. npm run dev
3. Open http://localhost:5173

## How to Connect Firebase (Week 3 upgrade)
1. Go to https://firebase.google.com and create a project
2. Add a Web app and copy the config
3. Open src/firebase.js
4. Uncomment the Firebase code and paste your config
5. Enable Firestore Database in Firebase console
6. Replace localDB calls in src/context/OrderContext.jsx with Firestore calls

## Project Structure
src/
  components/
    Sidebar.jsx       - Navigation sidebar
    OrderCard.jsx     - Reusable order card with actions
    Toast.jsx         - Notification system
  context/
    OrderContext.jsx  - Global state management
  pages/
    Dashboard.jsx     - Main dashboard with stats
    NewOrder.jsx      - Order entry form + bill preview
    Orders.jsx        - All orders with search and filter
    Payments.jsx      - Payment tracker
    BillPreview.jsx   - Bill viewer and PDF download
  utils/
    pdfGenerator.js   - jsPDF bill generation
  firebase.js         - Firebase config (connect here)

## AI Tools Used
- Claude (Anthropic) — Used for code structure suggestions, component logic, PDF layout
- All code reviewed, understood, and customized by the student

StitchTrack | FACE Prep Campus | Build-to-Learn 2026
