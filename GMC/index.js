// 1. Corrected Imports from the Web SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB4XqvNiRPLnNBSPUYcOJYi6XX6Ct0iIMg",
  authDomain: "gmc-votes-397c7.firebaseapp.com",
  databaseURL: "https://gmc-votes-397c7-default-rtdb.firebaseio.com",
  projectId: "gmc-votes-397c7",
  storageBucket: "gmc-votes-397c7.firebasestorage.app",
  messagingSenderId: "253080919842",
  appId: "1:253080919842:web:0bc9bb110df24153f88f7b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const voteRef = ref(db, 'totalVotes');

// Elements
let countEl = document.getElementById("count-el");
let incrementBtn = document.getElementById("increment-btn");

// 1. SYNC WITH THE WORLD: Listen for changes from the database
onValue(voteRef, (snapshot) => {
    const data = snapshot.val();
    countEl.textContent = data || 0; 
});

// 2. CHECK IF ALREADY VOTED
if (localStorage.getItem("hasVoted")) {
    incrementBtn.disabled = true;
    incrementBtn.innerText = "VOTED";
    incrementBtn.style.background = "grey";
}

// 3. THE VOTE FUNCTION
// We attach it to 'window' so the HTML onclick="increment()" can see it
window.increment = function() {
    if (localStorage.getItem("hasVoted")) return;

    // runTransaction ensures the count is accurate even if many people click at once
    runTransaction(voteRef, (currentValue) => {
        return (currentValue || 0) + 1;
    });

    // Mark as voted on this device
    localStorage.setItem("hasVoted", "true");
    incrementBtn.disabled = true;
    incrementBtn.innerText = "THANKS!";
    incrementBtn.style.background = "grey";
}