// Import the functions you need from the SDKs you need
//import { get } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
// import "https://cdn.jsdelivr.net/npm/chart.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { iDat } from "./firebase.js";

// get data from db

const zodiacs = ["Monkey", "Rooster", "Dog", "Pig", "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat"];

// testdata
const itemData = [
    {"name": "emerald",
    "dat": {
        "purchase_amt": 2,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,0,0,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 2
        }
    }},
    {"name": "diamond",
    "dat": {
        "purchase_amt": 2,
        "price": 2.3,
        "last_purchase_time": new Date(2025, 3, 10, 2, 20),
        "zodiacbuys": [0,0,0,1,0,1,0,2,1,0,0,1],
        "pairings": {
            "name": 0,
            "solo": 5
        }
    }},
];

// render chart configs using functions. this is to ensure that each chart does not share a config
function makePairedConfig() {
    return {
        type: 'bar',
        data: {
            labels: [],
            datasets: [
                {
                    label: "",
                    data: [],
                    fill: false,
                    backgroundColor: "rgb(255, 130, 201)",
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
}
// colors ripped from https://www.chartjs.org/docs/latest/samples/utils.html
function makeZodiacConfig() {
    return {
        type: 'pie',
            data: {
                labels: zodiacs,
                datasets: [
                    {
                        label: "",
                        data: [],
                        fill: false,
                        backgroundColor: ['rgb(255, 99, 132)', 'rgb(255, 130, 201)', 'rgb(255, 99, 132)', 'rgb(255, 159, 64)', 'rgb(255, 205, 86)', 'rgb(54, 162, 235)', 'rgb(153, 102, 255)', 'rgb(201, 203, 207)', 'rgb(158, 199, 47)', 'rgb(227, 105, 238)', 'rgb(30, 47, 129)', 'rgb(88, 91, 45)'],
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
};



const grid = document.getElementById("listings");

// iterates through every value in the dict. [key, data] == [key, value]
iDat.forEach((data, i) => {
    console.log(data.dat);
    console.log("hi");
    const listing = document.createElement("div");
    listing.className = "bg-green-900 bg-opacity-70 drop-shadow-sm rounded-xl w-[100%] p-7 border-4 border-orange-200 flex flex-col hover:scale-110 hover:border-orange-300 transition-all duration-200 ease-in-out text-yellow-50 font-[PT_Serif]"
    listing.innerHTML = `<div class="gap-1 flex justify-between align-top">
                            <h2 id="name" class="font-[Libre_Caslon_Text] font-semibold text-5xl xl:text-6xl 2xl:text-7xl italic text-yellow-200">
                                Emerald
                            </h2>
                            
                            <h3 id="price" class="font-medium text-xl underline text-green-200">
                                $price
                            </h3>
                        </div>
                        <h2 class="text-2xl font-medium pt-2">Sale Ranking: <span id="sale-ranking" class="font-semibold text-orange-300">1</span></h2>

                        <h1 class="font-semibold text-2xl pt-15 pb-2">Commonly bought with:</h1>
                        <canvas id="pairedChart" class="bg-slate-100 p-4 rounded-md drop-shadow-md shadow-yellow-100"></canvas>
                        <h1 class="font-semibold text-2xl pt-5 pb-2">A favourite among:</h1>
                        <canvas id="zodiacChart" class="bg-slate-100 p-4 rounded-md drop-shadow-md shadow-yellow-100"></canvas>`

    grid.appendChild(listing);

    // grab references to the objs we need to edit the text field of
    const name = listing.querySelector("#name");
    const price = listing.querySelector("#price");
    const ranking = listing.querySelector("#sale-ranking");
    const pairedChartRef = listing.querySelector("#pairedChart");
    const zodiacChartRef = listing.querySelector("#zodiacChart");

    // edit the text values
    name.innerText = data.name[0].toUpperCase() + data.name.slice(1);
    price.innerText = `S$${data.dat.price}`
    ranking.innerText = i+1;
    
    let pairedLabels = [];
    let pairedData = [];
    let zodiacData = data.dat.zodiacbuys;

    // load & format data
    /*
    Object.entries(data.dat.pairings).forEach(([key, value]) => {
        console.log(key, value);
        pairedLabels.push(key);
        pairedData.push(value);
    });
    */

    pairedLabels = data.dat.pairedItem;
    pairedData = data.dat.pairedCount;

    console.log(pairedData);

    // generate charts
    const pairedChart = new Chart(pairedChartRef, makePairedConfig());
    const zodiacChart = new Chart(zodiacChartRef, makeZodiacConfig());

    pairedChart.data.labels = pairedLabels;
    pairedChart.data.datasets[0].data = pairedData;

    zodiacChart.data.datasets[0].data = zodiacData;

    pairedChart.update();
    zodiacChart.update();


       
    
});