// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxxQFhgd-gRWVsvLRzOZ__1JQfWKxoP9s",
  authDomain: "precious-9004f.firebaseapp.com",
  projectId: "precious-9004f",
  storageBucket: "precious-9004f.firebasestorage.app",
  messagingSenderId: "444917988104",
  appId: "1:444917988104:web:d6e16180b5619da2584abd",
  measurementId: "G-2XRVSWQY96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function to save answers
window.saveAnswer = async function(answer, correct) {

  try {

    await addDoc(collection(db, "answers"), {
      answer: answer,
      correct: correct,
      time: serverTimestamp()
    });

    console.log("Answer saved!");

  } catch (e) {

    console.error("Error:", e);

  }

};