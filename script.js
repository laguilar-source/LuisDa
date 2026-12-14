const unitsByCategory = {
  length: {
    label: "Longitud",
    units: {
      m: { name: "Metro (m)", toBase: (v) => v, fromBase: (v) => v },
      cm: { name: "Centímetro (cm)", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      km: { name: "Kilómetro (km)", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      ft: { name: "Pie (ft)", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 }
    }
  },
  weight: {
    label: "Peso",
    units: {
      kg: { name: "Kilogramo (kg)", toBase: (v) => v, fromBase: (v) => v },
      g: { name: "Gramo (g)", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      lb: { name: "Libra (lb)", toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 }
    }
  },
  temperature: {
    label: "Temperatura",
    units: {
      C: { name: "Celsius (°C)", toBase: (v) => v, fromBase: (v) => v },
      F: { name: "Fahrenheit (°F)", toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
      K: { name: "Kelvin (K)", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 }
    }
  }
};

const categoryEl = document.getElementById("category");
const amountEl = document.getElementById("amount");
const fromUnitEl = document.getElementById("fromUnit");
const toUnitEl = document.getElementById("toUnit");
const resultTextEl = document.getElementById("resultText");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");

function populateUnits() {
  const cat = unitsByCategory[categoryEl.value];
  const keys = Object.keys(cat.units);

  fromUnitEl.innerHTML = "";
  toUnitEl.innerHTML = "";

  keys.forEach((key) => {
    const optFrom = document.createElement("option");
    optFrom.value = key;
    optFrom.textContent = cat.units[key].name;
    fromUnitEl.appendChild(optFrom);

    const optTo = document.createElement("option");
    optTo.value = key;
    optTo.textContent = cat.units[key].name;
    toUnitEl.appendChild(optTo);
  });

  if (keys.length > 1) {
    toUnitEl.selectedIndex = 1;
  }

  convert();
}

function formatNumber(num) {
  if (!Number.isFinite(num)) return "0";
  return Number(num.toFixed(4)).toString();
}

function convert() {
  const rawValue = parseFloat(amountEl.value);
  if (Number.isNaN(rawValue)) {
    resultTextEl.textContent = "Ingresa un número válido";
    return;
  }

  const catUnits = unitsByCategory[categoryEl.value].units;
  const fromObj = catUnits[fromUnitEl.value];
  const toObj = catUnits[toUnitEl.value];

  const baseValue = fromObj.toBase(rawValue);
  const convertedValue = toObj.fromBase(baseValue);

  resultTextEl.textContent = `${formatNumber(rawValue)} ${fromUnitEl.value} = ${formatNumber(convertedValue)} ${toUnitEl.value}`;
}

categoryEl.addEventListener("change", populateUnits);
amountEl.addEventListener("input", convert);
fromUnitEl.addEventListener("change", convert);
toUnitEl.addEventListener("change", convert);

swapBtn.addEventListener("click", () => {
  const temp = fromUnitEl.value;
  fromUnitEl.value = toUnitEl.value;
  toUnitEl.value = temp;
  convert();
});

clearBtn.addEventListener("click", () => {
  amountEl.value = "";
  resultTextEl.textContent = "Ingresa un número válido";
  amountEl.focus();
});

populateUnits();