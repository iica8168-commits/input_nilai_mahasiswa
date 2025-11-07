import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCnFcw4510H9utRqg5WQ6W5n67eh9BSC9M",
  authDomain: "input-nilai-mahasiswa-2458a.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-2458a",
  storageBucket: "input-nilai-mahasiswa-2458a.firebasestorage.app",
  messagingSenderId: "296302257651",
  appId: "1:296302257651:web:90ced343c9fee5d2795e86",
  measurementId: "G-7XP85YV750"

};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);