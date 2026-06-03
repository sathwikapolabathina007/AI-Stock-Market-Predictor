const result = document.getElementById("result");
const loader = document.getElementById("loader");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

// Dark Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Chart Setup
const ctx = document.getElementById("stockChart");

const stockChart = new Chart(ctx, {
    type: "line",

    data: {
        labels: [],
        datasets: [{
            label: "Stock Price",
            data: [],
            borderWidth: 3,
            tension: 0.4
        }]
    },

    options: {
        responsive: true
    }
});

// Fetch Real Stock Data
async function predictStock() {

    const stock =
        document.getElementById("stockInput")
        .value
        .trim()
        .toUpperCase();

    if (!stock) {
        alert("Please enter a stock symbol");
        return;
    }

    loader.style.display = "block";

    result.innerHTML = "Fetching stock data...";

    try {

        const apiKey = "VSAL3BOAU9XZ8SLD";

        const response = await fetch(
            `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${stock}&apikey=${apiKey}`
        );

        const data = await response.json();

        const quote = data["Global Quote"];

        if (!quote || !quote["05. price"]) {

            loader.style.display = "none";

            result.innerHTML =
                "❌ Stock not found or API limit reached.";

            return;
        }

        const price =
            parseFloat(quote["05. price"]);

        const change =
            quote["10. change percent"];

        loader.style.display = "none";

        result.innerHTML = `
            📈 <b>${stock}</b><br><br>

            Current Price:
            <span class="green">
                $${price.toFixed(2)}
            </span>

            <br><br>

            Daily Change:
            <span class="green">
                ${change}
            </span>

            <br><br>

            Data Source:
            Alpha Vantage
        `;

        // Update Chart
        stockChart.data.labels.push(stock);
        stockChart.data.datasets[0].data.push(price);
        stockChart.update();

        // Save History
        const li = document.createElement("li");

        li.innerHTML =
            `${stock} → $${price.toFixed(2)}`;

        historyList.appendChild(li);

        localStorage.setItem(
            "history",
            historyList.innerHTML
        );

    } catch (error) {

        console.error(error);

        loader.style.display = "none";

        result.innerHTML =
            "❌ Unable to fetch stock data.";
    }
}

// Load Saved History
window.onload = () => {

    const savedHistory =
        localStorage.getItem("history");

    if (savedHistory) {

        historyList.innerHTML =
            savedHistory;
    }
};