// Import the functions you need from the SDKs you need
//import { get } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
import "https://cdn.jsdelivr.net/npm/chart.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// get data from db

const zodiacs = ["Monkey", "Rooster", "Dog", "Pig", "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat"];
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
        "purchase_amt": 2,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,2,0,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 2
        }
    },
};

// render chart configs
const pairedConfig = {
    type: 'bar',
    data: {
        labels: [],
        datasets: [
            {
                label: "",
                data: [],
                fill: false,
                borderColor: "rgba(0,0,0,100)",
                tension: 0.1,
            }
        ]

    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: ''
            }
        }
    }
};

const zodiacConfig = {
  type: 'pie',
    data: {
        labels: zodiacs,
        datasets: [
            {
                label: "",
                data: [],
                fill: false,
                borderColor: "rgba(0,0,0,100)",
                tension: 0.1,
            }
        ]

    },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: ''
      }
    }
  },
};




console.log("hi");

const grid = document.getElementById("listings");

// iterates through every value in the dict. [key, data] == [key, value]
Object.entries(itemData).forEach(([key, data], i) => {
    console.log(i);
    console.log("hi");
    console.log(itemData);
    const listing = document.createElement("div");
    listing.className = "bg-green-900 bg-opacity-70 drop-shadow-sm rounded-xl w-[100%] py-6 px-5 border-4 border-orange-200 flex flex-col hover:scale-110 hover:border-orange-300 transition-all duration-200 ease-in-out text-yellow-50 font-[PT_Serif]"
    listing.innerHTML = `<div class="gap-1 flex justify-between align-top">
                            <h2 class="font-[Libre_Caslon_Text] font-semibold text-7xl italic text-yellow-200">
                                Emerald
                            </h2>
                            
                            <h3 id="price" class="font-medium text-lg underline">
                                $price
                            </h3>
                            </div>
                            <h2 id="sale-ranking" class="text-2xl font-medium">Sale Ranking: 1</h2>

                            <h1 class="font-semibold text-2xl pt-15">Commonly bought with:</h1>
                            <div id="pairedChart"></div>
                            <h1 class="font-semibold text-2xl pt-5">A favourite among:</h1>
                        <div id="zodiacChart"></div>`

    grid.appendChild(listing);

    // grab references to the objs we need to edit the text field of
    const name = listing.getElementById("name");
    const price = listing.getElementById("price");
    const ranking = listing.getElementById("sale-ranking");
    const pairedChartRef = listing.getElementById("pairedChart");
    const zodiacChartRef = listing.getElementById("zodiacChart");

    // edit the text values
    name.innerText = key;
    price.innerText = `S$${data.price}`
    ranking.innerText = i;
    
    // generate charts
    const pairedChart = new Chart(pairedChartRef, pairedConfig);
    const zodiacChart = new Chart(zodiacChartRef, zodiacConfig);


    // load data into config
    data.pairings.forEach(([key, value]) => {
        pairedChart.data.labels.push(key);
        pairedChart.data.datasets[0].data.push(value);
    })

    zodiacChart.data.datasets.data = data.zodiacbuys;    
    
});