const API_KEY = import.meta.env.VITE_EXCHANGERATE_API_KEY;

const currencies = [
  { code: "USD", country: "US" },
  { code: "EUR", country: "EU" },
  { code: "GBP", country: "GB" },
  { code: "JPY", country: "JP" },
  { code: "CAD", country: "CA" },
  { code: "AUD", country: "AU" },
  { code: "CHF", country: "CH" },
  { code: "CNY", country: "CN" },
  { code: "INR", country: "IN" },
  { code: "MXN", country: "MX" },
  { code: "BRL", country: "BR" },
  { code: "KRW", country: "KR" }
];

let cachedRates = {};

// API
async function getRates() {
  if (Object.keys(cachedRates).length > 0) return cachedRates;

  const res = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/DOP`);
  const data = await res.json();

  cachedRates = data.conversion_rates;
  document.getElementById("loader").style.display = "none";

  return cachedRates;
}

// Simular tendencia realista
function generateTrend(base) {
  let data = [];
  let value = base;

  for (let i = 0; i < 6; i++) {
    value += (Math.random() - 0.5) * base * 0.1;
    data.push(value.toFixed(2));
  }

  return data;
}

// Render tarjetas
function renderCards(rates) {
  const container = document.getElementById("cards");
  container.innerHTML = "";

  currencies.forEach(cur => {
    const rate = rates[cur.code];

    const div = document.createElement("div");
    div.className = "col-md-3";

    div.innerHTML = `
      <div class="card p-3 text-center">
        <img class="flag" src="https://flagsapi.com/${cur.country}/flat/64.png">
        <h5>${cur.code}</h5>
        <p id="rate-${cur.code}">${rate}</p>
        <div id="chart-${cur.code}"></div>
      </div>
    `;

    container.appendChild(div);
    createChart(`chart-${cur.code}`, generateTrend(rate));
  });
}

// Gráficos
function createChart(id, data) {
  const options = {
    chart: { type: 'line', height: 120, toolbar: { show: false } },
    series: [{ data }],
    xaxis: { categories: ['Ene','Feb','Mar','Abr','May','Jun'] },
    stroke: { curve: 'smooth' }
  };

  new ApexCharts(document.querySelector(`#${id}`), options).render();
}

// Init
async function init() {
  const rates = await getRates();
  renderCards(rates);
}

init();

// Calculadora optimizada
const input = document.getElementById("amount");

input.addEventListener("input", async () => {
  const rates = await getRates();

  currencies.forEach(cur => {
    const result = input.value * rates[cur.code];
    document.getElementById(`rate-${cur.code}`).innerText =
      input.value ? result.toFixed(2) : rates[cur.code];
  });
});