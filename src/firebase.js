// ============================================================
// FIREBASE CONFIGURATION
// Replace the config below with your own Firebase project config.
// Steps:
// 1. Go to https://firebase.google.com
// 2. Create a new project
// 3. Add a Web app
// 4. Copy the firebaseConfig object and paste it below
// 5. Enable Firestore Database in Firebase console
// ============================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAN1HgT1kJJ5o-6t4hDKgilGrvP31vWJTg",
  authDomain: "needledesk.firebaseapp.com",
  projectId: "needledesk",
  storageBucket: "needledesk.firebasestorage.app",
  messagingSenderId: "612593723973",
  appId: "1:612593723973:web:57682fb8d7a0c79e67912c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const localDB = {
  getOrders: () => {
    const data = localStorage.getItem("stitchtrack_orders");
    return data ? JSON.parse(data) : [];
  },
  saveOrders: (orders) => {
    localStorage.setItem("stitchtrack_orders", JSON.stringify(orders));
  },
};