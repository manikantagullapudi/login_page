import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";

import { 
  getAuth, 
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Email Sign Up
window.signup = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      msg.style.color = "#00ffae";
      msg.innerText = "Account created successfully ✅";
    })
    .catch(error => {
      msg.style.color = "#ffcccc";
      msg.innerText = error.message;
    });
};

// Google Login
window.googleLogin = function () {
  signInWithPopup(auth, provider)
    .then(() => {
      document.getElementById("msg").style.color = "#00ffae";
      document.getElementById("msg").innerText = "Google login successful ✅";
    })
    .catch(error => {
      document.getElementById("msg").style.color = "#ffcccc";
      document.getElementById("msg").innerText = error.message;
    });
};
