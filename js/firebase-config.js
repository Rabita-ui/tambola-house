import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDV5Q1F18vYtaaEy4ac31LXplCkTr2U6A",
  authDomain: "tambola-house-3dc56.firebaseapp.com",
  projectId: "tambola-house-3dc56",
  storageBucket: "tambola-house-3dc56.firebasestorage.app",
  messagingSenderId: "267918174188",
  appId: "1:267918174188:web:0bf6b47282f1b14d44c2c9"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Fixed 90-number sequence for all draws (1 to 90)
export const FIXED_SEQUENCE = [
  47, 12, 83, 5, 61, 29, 74, 38, 16, 53,
  68, 24, 7, 80, 43, 19, 66, 32, 88, 9,
  55, 27, 71, 40, 14, 62, 35, 22, 49, 77,
  3, 58, 31, 84, 11, 64, 26, 90, 18, 51,
  73, 6, 41, 87, 34, 60, 2, 79, 45, 13,
  69, 37, 21, 56, 30, 82, 10, 63, 28, 76,
  4, 48, 86, 17, 59, 33, 8, 52, 25, 70,
  39, 89, 15, 65, 44, 20, 57, 36, 81, 23,
  54, 42, 78, 1, 67, 46, 72, 85, 50, 75
];

// Generate a valid 3x9 Tambola ticket (15 numbers total, 5 per row)
export function generateTicketGrid() {
  const grid = Array.from({ length: 3 }, () => Array(9).fill(null));
  
  // Pick 3 numbers from each column's range
  const cols = Array.from({ length: 9 }, (_, c) => {
    const min = c * 10 + 1;
    const max = c === 8 ? 90 : min + 9;
    const nums = [];
    while (nums.length < 3) {
      const n = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!nums.includes(n)) nums.push(n);
    }
    return nums.sort((a, b) => a - b);
  });

  // Column slot counts sum to 15: [2,2,1,2,1,2,1,2,2]
  const colSlots = [2, 2, 1, 2, 1, 2, 1, 2, 2];
  let rowCounts = [0, 0, 0];

  for (let c = 0; c < 9; c++) {
    const count = colSlots[c];
    // Pick rows that still need numbers
    const availableRows = [0, 1, 2].filter(r => rowCounts[r] < 5).sort(() => Math.random() - 0.5);
    const chosenRows = availableRows.slice(0, count).sort((a, b) => a - b);
    
    for (let i = 0; i < count; i++) {
      grid[chosenRows[i]][c] = cols[c][i];
      rowCounts[chosenRows[i]]++;
    }
  }
  return grid;
}

// Create user document in Firestore on first login/register
export async function ensureUserDoc(user, name = "") {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      email: user.email,
      name: name || user.email.split("@")[0],
      tokenBalance: 0
    });
  }
}
