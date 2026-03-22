// 🔥 Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  setDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyA1vCNrB-qhvgyC1WzVCTHtUAa8_5m3si0",
  authDomain: "login-page-86ade.firebaseapp.com",
  projectId: "login-page-86ade",
  storageBucket: "login-page-86ade.appspot.com",
  messagingSenderId: "96979253132",
  appId: "1:96979253132:web:0ef84c5d4892e0499cc8a9",
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 🔐 LOGIN
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("✅ Login Successful");
      console.log(userCredential.user);
    })
    .catch((error) => {
      alert("❌ " + error.message);
    });
});

// 🆕 SIGN UP + STORE DATA IN FIRESTORE
document.getElementById("signUp").addEventListener("click", async function (e) {
  e.preventDefault();

  const email = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;

    // 🔥 Save user data in Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      uid: user.uid,
      createdAt: new Date().toISOString(),
    });

    alert("✅ Account Created & Data Stored");
  } catch (error) {
    alert("❌ " + error.message);
  }
});

// 🔑 FORGOT PASSWORD
document
  .getElementById("forgotPassword")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const email = document.getElementById("username").value;

    if (!email) {
      alert("Enter your email first!");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("📩 Password reset email sent");
      })
      .catch((error) => {
        alert("❌ " + error.message);
      });
  });
