const result = document.getElementById("result");

const loader = document.getElementById("loader");

const historyList = document.getElementById("historyList");

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

const ctx = document.getElementById("stockChart");

const stockChart = new Chart(ctx, {
    type: "line",

    data: {
        labels: [],

        datasets: [{
            label: "Predicted Price",

            data: [],

            borderWidth: 3
        }]
    },

    options: {
        responsive: true
    }
});

async function predictStock() {

    const stock =
        document.getElementById("stockInput").value;

    if(stock === ""){
        alert("Please enter stock symbol");
        return;
    }

    loader.style.display = "block";

    result.innerHTML = "Predicting...";

    try{

        const response = await fetch(
            "http://localhost:8080/predict",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({stock})
            }
        );

        const data = await response.json();

        loader.style.display = "none";

        result.innerHTML =
            `
            📈 ${data.stock}
            <br><br>
            Predicted Price:
            $${data.predictedPrice}
            `;

        // Update chart

        stockChart.data.labels.push(data.stock);

        stockChart.data.datasets[0].data.push(
            data.predictedPrice
        );

        stockChart.update();

        // Add history

        const li = document.createElement("li");

        li.innerHTML =
            `${data.stock} → $${data.predictedPrice}`;

        historyList.appendChild(li);

        // Save in local storage

        localStorage.setItem(
            "history",
            historyList.innerHTML
        );

    }catch(error){

        loader.style.display = "none";

        result.innerHTML = "Server Error";
    }
}

// Load history

window.onload = () => {

    const savedHistory =
        localStorage.getItem("history");

    if(savedHistory){
        historyList.innerHTML = savedHistory;
    }
};