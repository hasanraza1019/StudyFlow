import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* 🔥 FIREBASE CONFIG (yahan paste karo) */
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


const firebaseConfig = {
  apiKey: "YAHAN_PASTE",
  authDomain: "YAHAN_PASTE",
  projectId: "YAHAN_PASTE",
  appId: "YAHAN_PASTE"
};
/* =========================
   🔐 AUTH FUNCTIONS
========================= */

window.login = function () {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(user => {
      document.getElementById("loginBox").style.display = "none";
      document.getElementById("app").style.display = "block";
      document.getElementById("userInfo").innerText = email;
    })
    .catch(err => {
      document.getElementById("msg").innerText = err.message;
    });
}

window.signup = function () {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(user => {
      document.getElementById("msg").innerText = "Account Created ✅";
    })
    .catch(err => {
      document.getElementById("msg").innerText = err.message;
    });
}