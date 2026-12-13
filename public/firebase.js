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
const itemDataFiller = {
    "emerald": {
        "purchase_amt": 2,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,0,0,1,0,0,1],
        "pairedItem": ["solo", "silver ring"],
        "pairedCount": [3, 5]
    },
    "ruby": {
        "purchase_amt": 4,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,2,0,1,0,0,1],
        "pairedItem": ["solo", "silver ring"],
        "pairedCount": [3, 2]
    },
    "tylenol": {
        "purchase_amt": 3,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,2,0,1,0,1,2,0,1,0,0,1],
        "pairedItem": ["solo", "silver ring"],
        "pairedCount": [3, 5]
    },
};

const zodiacRec = {
    "Monkey": {
        "name": "Ruby",
        "desc": "Rubies and their red is considered to be a passionate color with lots of energy whether it relates to love or war. It is widely considered to be the color of powerful feelings, liveliness even. Some customs follow that it is able to dispel entities that leech positive energy, thus promoting your own spiritual vitality. From the West to the far reaches of the East, red is one of the most popular and attractive colors.",
    },
    "Rooster": {
        "name": "Ruby",
        "desc": "Rubies and their red is considered to be a passionate color with lots of energy whether it relates to love or war. It is widely considered to be the color of powerful feelings, liveliness even. Some customs follow that it is able to dispel entities that leech positive energy, thus promoting your own spiritual vitality. From the West to the far reaches of the East, red is one of the most popular and attractive colors.",
    },
    "Dog": {
        "name": "Ruby",
        "desc": "Rubies and their red is considered to be a passionate color with lots of energy whether it relates to love or war. It is widely considered to be the color of powerful feelings, liveliness even. Some customs follow that it is able to dispel entities that leech positive energy, thus promoting your own spiritual vitality. From the West to the far reaches of the East, red is one of the most popular and attractive colors.",
    },
    "Pig": {
        "name": "Ruby",
        "desc": "Rubies and their red is considered to be a passionate color with lots of energy whether it relates to love or war. It is widely considered to be the color of powerful feelings, liveliness even. Some customs follow that it is able to dispel entities that leech positive energy, thus promoting your own spiritual vitality. From the West to the far reaches of the East, red is one of the most popular and attractive colors.",
    },
    "Rat": {
        "name": "Jadite",
        "desc": "Jadeite is a stone of serenity, blessing the spirit with a sense of peace, balance, and sacred wisdom. It carries a gentle yet powerful vibration that soothes the nervous system and calms emotional turbulence, making it a treasured ally for those navigating stress, anxiety, or grief. Like the still waters of a sacred lake, Jadeite helps one return to their center, releasing fear and encouraging a grounded heart-space from which to move forward with grace.",
    },
    "Ox": {
        "name": "Jadite",
        "desc": "Jadeite is a stone of serenity, blessing the spirit with a sense of peace, balance, and sacred wisdom. It carries a gentle yet powerful vibration that soothes the nervous system and calms emotional turbulence, making it a treasured ally for those navigating stress, anxiety, or grief. Like the still waters of a sacred lake, Jadeite helps one return to their center, releasing fear and encouraging a grounded heart-space from which to move forward with grace.",
    },
    "Tiger": {
        "name": "Jadite",
        "desc": "Jadeite is a stone of serenity, blessing the spirit with a sense of peace, balance, and sacred wisdom. It carries a gentle yet powerful vibration that soothes the nervous system and calms emotional turbulence, making it a treasured ally for those navigating stress, anxiety, or grief. Like the still waters of a sacred lake, Jadeite helps one return to their center, releasing fear and encouraging a grounded heart-space from which to move forward with grace.",
    },
    "Rabbit": {
        "name": "Jadite",
        "desc": "Jadeite is a stone of serenity, blessing the spirit with a sense of peace, balance, and sacred wisdom. It carries a gentle yet powerful vibration that soothes the nervous system and calms emotional turbulence, making it a treasured ally for those navigating stress, anxiety, or grief. Like the still waters of a sacred lake, Jadeite helps one return to their center, releasing fear and encouraging a grounded heart-space from which to move forward with grace.",
    },
    "Dragon": {
        "name": "Amethyst",
        "desc": "The name Amethyst is a combination of some Greek words. 'A' translates as 'none' and 'methystos' translated as 'drunk'. For the Greeks, this was the literal translation. They drank expensive wine from jugs and goblets from Amethyst which would ensure them that they would not become drunk. Later, they put an Amethyst in a glass. If you were a frequent drinker, an amulet in a necklace was even easier to ward off drunkenness.",
    },
    "Snake": {
        "name": "Amethyst",
        "desc": "The name Amethyst is a combination of some Greek words. 'A' translates as 'none' and 'methystos' translated as 'drunk'. For the Greeks, this was the literal translation. They drank expensive wine from jugs and goblets from Amethyst which would ensure them that they would not become drunk. Later, they put an Amethyst in a glass. If you were a frequent drinker, an amulet in a necklace was even easier to ward off drunkenness.",
    },
    "Horse": {
        "name": "Amethyst",
        "desc": "The name Amethyst is a combination of some Greek words. 'A' translates as 'none' and 'methystos' translated as 'drunk'. For the Greeks, this was the literal translation. They drank expensive wine from jugs and goblets from Amethyst which would ensure them that they would not become drunk. Later, they put an Amethyst in a glass. If you were a frequent drinker, an amulet in a necklace was even easier to ward off drunkenness.",
    },
    "Goat": {
        "name": "Amethyst",
        "desc": "The name Amethyst is a combination of some Greek words. 'A' translates as 'none' and 'methystos' translated as 'drunk'. For the Greeks, this was the literal translation. They drank expensive wine from jugs and goblets from Amethyst which would ensure them that they would not become drunk. Later, they put an Amethyst in a glass. If you were a frequent drinker, an amulet in a necklace was even easier to ward off drunkenness.",
    },
};



// get data
let iDat = [];
console.log("data");
const saleDataSort = query(saleDatRef, orderByChild("purchase_amt"));
// const zodiacRef = ref(db, "zodiac_suggestions");

// writeSampleData(itemDataFiller);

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