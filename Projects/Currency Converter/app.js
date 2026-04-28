// app.js - corrected

const BASE_URL = "https://api.frankfurter.app/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#getRate");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// populate dropdowns from countryList (codes.js must be loaded first)
for (let select of dropdowns) {
  for (let currCode in countryList) {
    if (!Object.prototype.hasOwnProperty.call(countryList, currCode)) continue;
    const newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    // default selection
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }
    select.append(newOption);
  }

  // update flag when selection changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// update flag image for a select element
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode] || "UN"; // fallback
  const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  const img = element.parentElement.querySelector("img");
  if (img) img.src = newSrc;
};

// perform the exchange rate fetch and display result
const updateExchangeRate = async () => {
  // read and validate amount
  let amtVal = Number(amountInput.value);
  if (!amtVal || amtVal <= 0) {
    amtVal = 1;
    amountInput.value = "1";
  }

  // if from and to are same, short-circuit
  if (fromCurr.value === toCurr.value) {
    msg.innerText = `${amtVal} ${fromCurr.value} = ${amtVal.toFixed(2)} ${toCurr.value}`;
    return;
  }

  const URL = `${BASE_URL}?amount=${encodeURIComponent(amtVal)}&from=${encodeURIComponent(fromCurr.value)}&to=${encodeURIComponent(toCurr.value)}`;

  msg.innerText = "Fetching exchange rate...";

  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();

    // Frankfurter returns rates object: { rates: { "INR": 83.27 } }
    const rate = data.rates && data.rates[toCurr.value];
    if (rate === undefined) {
      msg.innerText = "Exchange rate not available for selected currencies.";
      return;
    }

    // if API returned amount, data.amount equals requested amount; but using amtVal * (rate/1)
    // Some endpoints return converted amount directly; Frankfurter here returns rates, so:
    const finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    console.error("Fetch error:", err);
    msg.innerText = "Could not fetch exchange rate. Check your connection or try again later.";
  }
};

// attach button event
btn.addEventListener("click", () => {
  updateExchangeRate();
});

// optional: update when user changes dropdowns or amount (nice UX)
fromCurr.addEventListener("change", updateExchangeRate);
toCurr.addEventListener("change", updateExchangeRate);
amountInput.addEventListener("input", () => {
  // don't spam fetch on each keystroke; just update message and keep button for final fetch
  // (If you want live updates, remove this comment and call updateExchangeRate here)
});

// initial flags and initial fetch on load
window.addEventListener("load", () => {
  // set flags to match default selections
  updateFlag(fromCurr);
  updateFlag(toCurr);
  // initial fetch
  updateExchangeRate();
});
