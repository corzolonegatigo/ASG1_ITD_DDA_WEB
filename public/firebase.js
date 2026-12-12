// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getDatabase, ref } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// holy data leak
const firebaseConfig = {
    apiKey: "AIzaSyBk8515_NT1Ksi8PHGzosKj24XJOaxX5cY",
    authDomain: "asg1-dda-e36de.firebaseapp.com",
    databaseURL: "https://asg1-dda-e36de-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "asg1-dda-e36de",
    storageBucket: "asg1-dda-e36de.firebasestorage.app",
    messagingSenderId: "33565352704",
    appId: "1:33565352704:web:39c61c1385f554560b89e5"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const saleDatRef = ref(db, "stone_sales");

console.log("hello!");
