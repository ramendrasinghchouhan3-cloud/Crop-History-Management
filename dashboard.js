console.log("JS Loaded ✅");

let chart;
let expenses = [];

// ================= ADD CROP =================
function addCrop() {

    let farmer = document.getElementById("farmer").value;
    let land = document.getElementById("land").value;
    let area = document.getElementById("area").value;

    let crop = document.getElementById("crop").value;
    let season = document.getElementById("season").value;
    let fertilizer = document.getElementById("fertilizer").value;
    let yieldVal = document.getElementById("yield").value;

    let price = Number(document.getElementById("price").value);

    let investment = expenses.reduce((t, i) => t + i.amount, 0);
    let profit = price - investment;

    fetch("http://localhost:3000/addCrop", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            farmer, land, area,
            crop, season, fertilizer,
            yield: yieldVal,
            investment, price, profit,
            expenses
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        clearFields();
        loadCrops();
    })
    .catch(err => {
        console.log(err);
        alert("Error saving crop ❌");
    });
}

// ================= LOAD CROPS =================
function loadCrops() {

    fetch("http://localhost:3000/getCrops")
    .then(res => res.json())
    .then(data => {

        console.log("DATA:", data); // debug

        let list = document.getElementById("cropList");
        list.innerHTML = "";

        let totalProfit = 0;
        let count = 0;

        let cropNames = [];
        let profits = [];

        data.forEach(d => {

            totalProfit += Number(d.profit || 0);
            count++;

            cropNames.push((d.farmer || "") + " - " + (d.crop || ""));
            profits.push(Number(d.profit || 0));

            list.innerHTML += `
<li class="list-group-item d-flex justify-content-between">

<div>

👤 <b>Farmer:</b> ${d.farmer || "-"} <br>
🌍 <b>Land:</b> ${d.land || "-"} (${d.area || "-"}) <br>

🌱 <b>Crop:</b> ${d.crop || "-"} <br>
📅 <b>Season:</b> ${d.season || "-"} <br>
🧪 <b>Fertilizer:</b> ${d.fertilizer || "-"} <br>

📦 <b>Yield:</b> ${d.yield || "-"} <br>

💸 <b>Investment:</b> ₹${d.investment || 0} <br>
💰 <b>Selling Price:</b> ₹${d.price || 0} <br>
📊 <b>Profit:</b> ₹${d.profit || 0} <br>

<b>Expenses:</b><br>
${d.expenses && d.expenses.length > 0 
    ? d.expenses.map(e => `• ${e.name}: ₹${e.amount}`).join("<br>") 
    : "-"}

</div>

<div>
<button class="btn btn-danger btn-sm mb-1"
onclick="deleteCrop('${d._id}')">Delete</button>
</div>

</li>`;
        });

        document.getElementById("totalCrops").innerText = count;
        document.getElementById("totalProfit").innerText = totalProfit;

        // GRAPH
        if (chart) chart.destroy();

        let ctx = document.getElementById("myChart").getContext("2d");

        chart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: cropNames,
                datasets: [{
                    label: "Profit",
                    data: profits
                }]
            }
        });

    })
    .catch(err => {
        console.log(err);
        alert("Error loading crops ❌");
    });
}

// ================= DELETE =================
function deleteCrop(id) {

    fetch(`http://localhost:3000/deleteCrop/${id}`, {
        method: "DELETE"
    })
    .then(() => loadCrops())
    .catch(err => console.log(err));
}

// ================= EXPENSE =================
function addExpense() {

    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (!name || !amount) {
        alert("Enter expense properly");
        return;
    }

    expenses.push({ name, amount });
    renderExpenses();
}

function renderExpenses() {

    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach((e, i) => {
        list.innerHTML += `
<li class="list-group-item d-flex justify-content-between">
${e.name} - ₹${e.amount}
<button onclick="deleteExpense(${i})">❌</button>
</li>`;
    });
}

function deleteExpense(i) {
    expenses.splice(i, 1);
    renderExpenses();
}

// ================= CLEAR =================
function clearFields() {

    document.querySelectorAll("input").forEach(i => i.value = "");
    document.getElementById("note").value = "";

    expenses = [];
    renderExpenses();
}

// ================= LOAD ON START =================
window.onload = loadCrops;
// ================= WEATHER =================

function getWeather() {

    let city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Enter city name");
        return;
    }

    let apiKey = "f0a26f8a47f61b82344cf4a7c9e46232";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    document.getElementById("weatherResult").innerHTML = "Loading... ⏳";

    fetch(url)
    .then(res => res.json())
    .then(data => {

        if (data.cod !== 200) {
            document.getElementById("weatherResult").innerHTML =
            `<span class="text-danger">❌ ${data.message}</span>`;
            return;
        }

        showWeather(data);

    })
    .catch(() => {
        document.getElementById("weatherResult").innerHTML = "Error ❌";
    });
}

// ================= CURRENT LOCATION =================

function getCurrentWeather() {

    navigator.geolocation.getCurrentPosition(position => {

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        let apiKey = "YOUR_API_KEY";

        let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        fetch(url)
        .then(res => res.json())
        .then(data => {
            showWeather(data);
        });

    });
}

// ================= SHOW WEATHER =================

function showWeather(data) {

    let temp = data.main.temp;
    let weather = data.weather[0].main;
    let humidity = data.main.humidity;
    let wind = data.wind.speed;
    let icon = data.weather[0].icon;

    document.getElementById("weatherResult").innerHTML = `
        <div class="card p-3 shadow">
            <h5>${data.name}</h5>

            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">

            <p>🌡 Temp: ${temp}°C</p>
            <p>🌥 Weather: ${weather}</p>
            <p>💧 Humidity: ${humidity}%</p>
            <p>🌬 Wind: ${wind} m/s</p>
        </div>
    `;
}