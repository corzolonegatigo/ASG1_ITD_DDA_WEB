// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getDatabase, ref, get, set, query, orderByChild } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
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
  appId: "1:33565352704:web:ec35e3bbaec5e9090b89e5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const saleDatRef = ref(db, "stone_sales");

console.log("hello!");
const itemData = {
    "emerald": {
        "purchase_amt": 2,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,0,0,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 2
        }
    },
    "ruby": {
        "purchase_amt": 4,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,2,0,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 2
        }
    },
    "tylenol": {
        "purchase_amt": 3,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,2,0,1,0,1,2,0,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 3
        }
    },
};

// writeSampleData(itemData)

// get data
let iDat = [];
console.log("data");
const saleDataSort = query(saleDatRef, orderByChild("purchase_amt"));
try {
    
    const snapshot = await get(saleDataSort);
    if (snapshot.exists()) {
        snapshot.forEach((child) => {
            iDat.push({name: child.key, dat: child.val()});
        });
    } else {
        console.log("no data");
    }

    iDat.reverse();

}
catch (err) {
    console.error(err);
};

console.log(iDat);
    


export async function writeSampleData(data) {
    console.log("datawrite")
    try {
        await set(saleDatRef, 
            data
        );
    } catch (err) {
        console.error("add dat error:", err);
    }
    
};


export {iDat};