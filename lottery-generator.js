let pastResults = []; 

// 🔥 Fetch LIVE results
async function fetchResults() {
    try {
        let res = await fetch("https://api.4dgrab.com/v1/results/damacai");
        let data = await res.json();
        // Extract top results (adapt if API format changes)
        pastResults = data.results.map(r => r.number);
        console.log("Live Data Loaded:", pastResults);
    } catch (err) {
        console.log("API failed, using fallback data");
        // fallback data
        pastResults = ["9638","2439","5327","1790","1484"];
    }
}

// Build weights
function getWeights() {
    let freq = Array(10).fill(1);
    pastResults.forEach(num => {
        num.split("").forEach(d => {
            freq[d]++;
        });
    });
    return freq;
}

function weightedRandom(weights) {
    let sum = weights.reduce((a,b)=>a+b,0);
    let r = Math.random() * sum;
    for (let i=0;i<weights.length;i++) {
        if (r < weights[i]) return i;
        r -= weights[i];
    }
}

// Generate number
function generate4D() {
    let weights = getWeights();
    let num = "";
    for (let i=0;i<4;i++) {
        num += weightedRandom(weights);
    }
    return num;
}

// UI
async function generate() {
    await fetchResults();
    let div = document.getElementById("results");
    div.innerHTML = "";
    for (let i=0;i<5;i++) {
        div.innerHTML += `<div class=\"card\">🎯 ${generate4D()}</div>`;
    }
}