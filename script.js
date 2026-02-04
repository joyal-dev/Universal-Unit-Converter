// Conversion definitions (base unit approach)
const units = {
  length: {
    m: 1,
    km: 1000,
    mi: 1609.344,          // exact
    ft: 0.3048             // exact
  },

  mass: {
    kg: 1,
    g: 0.001,
    lb: 0.45359237         // exact
  },

  time: {
    s: 1,
    min: 60,
    hr: 3600
  },

  speed: {
    "m/s": 1,
    "km/h": 0.2777777778,  // exact (1/3.6)
    mph: 0.44704           // exact
  },

  area: {
    "m2": 1,
    "km2": 1_000_000,
    acre: 4046.8564224     // exact
  },

  volume: {
    L: 1,
    m3: 1000,
    gal: 3.785411784       // US liquid gallon (exact)
  },

  temperature: "custom",

  angle: {
    deg: 1,
    rad: 57.2957795131     // 180 / π
  },

  pressure: {
    Pa: 1,
    bar: 100000,           // exact
    psi: 6894.757293168    // exact
  },

  energy: {
    J: 1,
    kJ: 1000,
    cal: 4.184             // thermochemical calorie
  },

  power: {
    W: 1,
    kW: 1000,
    hp: 745.699871582      // mechanical horsepower
  },

  force: {
    N: 1,
    kN: 1000
  },

  density: {
    "kg/m3": 1,
    "g/cm3": 1000
  },

  current: {
    A: 1,
    mA: 0.001
  },

  fuel: {
    "km/L": 1,
    mpg: 0.4251437075      // US mpg → km/L
  },

  data: {
    bit: 1,
    byte: 8,
    KB: 8192,              // 1024 bytes
    MB: 8_388_608          // 1024² bytes
  },

  currency: {
    USD: 1,
    INR: 83,               // static placeholder
    EUR: 0.92              // static placeholder
  }
};


// Populate category dropdown
const categorySelect = document.getElementById("category");
Object.keys(units).forEach(cat => {
  categorySelect.add(new Option(cat.toUpperCase(), cat));
});

categorySelect.onchange = populateUnits;
populateUnits();

function populateUnits() {
  const category = categorySelect.value;
  const from = document.getElementById("fromUnit");
  const to = document.getElementById("toUnit");

  from.innerHTML = "";
  to.innerHTML = "";

  if (units[category] === "custom") {
    ["C", "F", "K"].forEach(u => {
      from.add(new Option(u, u));
      to.add(new Option(u, u));
    });
    return;
  }

  Object.keys(units[category]).forEach(unit => {
    from.add(new Option(unit, unit));
    to.add(new Option(unit, unit));
  });
}

function convert() {
  const value = parseFloat(document.getElementById("inputValue").value);
  if (isNaN(value)) return;

  const category = categorySelect.value;
  const from = document.getElementById("fromUnit").value;
  const to = document.getElementById("toUnit").value;

  let result;

  if (category === "temperature") {
    result = convertTemperature(value, from, to);
  } else {
    if (category === 'currency') {
      // rates stored as currency amount per 1 USD (e.g. INR:83 means 1 USD = 83 INR)
      // convert A -> B: value * (rate_B / rate_A)
      result = value * (units.currency[to] / units.currency[from]);
    } else {
      const base = value * units[category][from];
      result = base / units[category][to];
    }
  }

  document.getElementById("result").innerText =
    `${result.toFixed(4)} ${to}`;
}

// Temperature logic
function convertTemperature(val, from, to) {
  if (from === to) return val;

  let celsius;
  if (from === "C") celsius = val;
  if (from === "F") celsius = (val - 32) * 5/9;
  if (from === "K") celsius = val - 273.15;

  if (to === "C") return celsius;
  if (to === "F") return (celsius * 9/5) + 32;
  if (to === "K") return celsius + 273.15;
}
