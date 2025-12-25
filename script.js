// Currency rates stored in an array of objects (relative to USD)
const currencyRates = [
  { code: "USD", rate: 1 },
  { code: "INR", rate: 83.20 },
  { code: "EUR", rate: 0.92 },
  { code: "GBP", rate: 0.78 },
  { code: "JPY", rate: 146.50 },
  { code: "AUD", rate: 1.54 }
];

// Getting elements
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("resultText");

// Load dropdown list from currency array
function loadCurrencyOptions() {
  currencyRates.forEach(currency => {
    fromCurrency.innerHTML += `<option value="${currency.code}">${currency.code}</option>`;
    toCurrency.innerHTML += `<option value="${currency.code}">${currency.code}</option>`;
  });

  // Default selection
  fromCurrency.value = "USD";
  toCurrency.value = "INR";
}

// Find rate by currency code (helper function)
function getRate(code) {
  return currencyRates.find(c => c.code === code).rate;
}

// Convert amount
function convertCurrency() {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amount || amount <= 0) {
    resultText.innerText = "Please enter a valid amount.";
    return;
  }

  const baseAmountUSD = amount / getRate(from);    // convert to USD
  const convertedAmount = baseAmountUSD * getRate(to); // convert to target currency

  resultText.innerText = `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
}

// Event listener
convertBtn.addEventListener("click", convertCurrency);

// Load currency list on start
loadCurrencyOptions();
