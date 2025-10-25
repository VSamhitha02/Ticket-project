import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";

// DOM elements
const loginPage = document.getElementById("login-page");
const dashboard = document.getElementById("dashboard");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

// ✅ Login logic
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);

    // Show dashboard, hide login
    loginPage.classList.remove("active");
    loginPage.classList.add("hidden");
    dashboard.classList.remove("hidden");
    dashboard.classList.add("active");
  } catch (error) {
    alert("Login Failed: " + error.message);
  }
});

// ✅ Logout logic
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  dashboard.classList.remove("active");
  dashboard.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginPage.classList.add("active");
});
