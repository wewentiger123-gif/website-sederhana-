import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDELshfEEkjYeSgayOnygMGC-CN22AvNEw",
  authDomain: "website-sekolah-d02c5.firebasea.com",
  projectId: "website-sekolah-d02c5",
  storageBucket: "website-sekolah-d02c5.firebasestorage.app",
  messagingSenderId: "765131362924",
  appId: "1:765131362924:web:20595be376dbbfb1cfbe49"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

window.loginGoogle = () => {
  signInWithPopup(auth, provider)
    .catch(err => alert(err.message));
};

document.getElementById("logout").onclick = () => {
  signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById("user").innerHTML =
      `<p>Halo, <b>${user.displayName}</b></p>`;
    document.getElementById("logout").style.display = "block";
  } else {
    document.getElementById("user").innerHTML = "";
    document.getElementById("logout").style.display = "none";
  }
});