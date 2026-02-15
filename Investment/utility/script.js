  const amountInput = document.getElementById("amount");
  const tokenSelect = document.getElementById("token");
  const tableWrapper = document.getElementById("calcTable");

  const chargeEl = document.getElementById("charge");
  const payableEl = document.getElementById("payable");
  const btcEl = document.getElementById("btc");

  const FIXED_CHARGE = 21;
  const MIN = 5;
  const MAX = 100000;
  const BTC_RATE = 1;

  // Listen to BOTH amount typing and token selection
  amountInput.addEventListener("input", toggleTable);
  tokenSelect.addEventListener("change", toggleTable);

  function toggleTable() {
    const amount = parseFloat(amountInput.value);
    const token = tokenSelect.value;

    // Hide if either field is empty
    if (!amountInput.value || !token || isNaN(amount)) {
      hideTable();
      resetValues();
      return;
    }

    // Validate amount
    if (amount < MIN || amount > MAX) {
      hideTable();
      resetValues();
      return;
    }

    // Show table when BOTH are valid
    tableWrapper.classList.remove("d-none");

    const payable = amount + FIXED_CHARGE;
    const btcValue = payable / BTC_RATE;

    chargeEl.innerText = FIXED_CHARGE.toFixed(2);
    payableEl.innerText = payable.toFixed(2);
    btcEl.innerText = btcValue.toFixed(6);
  }

  function hideTable() {
    tableWrapper.classList.add("d-none");
  }

  function resetValues() {
    chargeEl.innerText = "0.00";
    payableEl.innerText = "0.00";
    btcEl.innerText = "0.00";
  }