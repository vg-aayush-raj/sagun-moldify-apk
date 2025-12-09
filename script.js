// Calculate on page load
window.onload = function () {
  calculate();
};

function calculate() {
  // Get input values
  const rawMaterialKgCost =
    parseFloat(document.getElementById("rawMaterialKgCost").value) || 0;
  const costPerGram = rawMaterialKgCost / 1000; // Convert kg to gram
  const grammage = parseFloat(document.getElementById("grammage").value) || 0;
  const totalExpense =
    parseFloat(document.getElementById("totalExpense").value) || 0;
  const cupsManufactured =
    parseFloat(document.getElementById("cupsManufactured").value) || 1; // Prevent division by zero
  const profitMarginPercent =
    parseFloat(document.getElementById("profitMargin").value) || 0;

  const GST_RATE = 0.18; // 18% GST

  // === Base Calculations ===
  // Raw material cost per cup (base price without GST)
  const rawMaterialCostPerCup = grammage * costPerGram;

  // Expense cost per cup (no GST involved)
  const expenseCostPerCup = totalExpense / cupsManufactured;

  // Total raw material cost for all cups
  const totalRawMaterialCost = rawMaterialCostPerCup * cupsManufactured;

  // GST credit on total raw material purchase, distributed per cup
  const gstCreditPerCup = (totalRawMaterialCost * GST_RATE) / cupsManufactured;

  // Display cost per gram (below raw material kg cost input)
  document.getElementById("gramCost").textContent = `₹${costPerGram.toFixed(
    4
  )}`;

  // Update profit margin labels dynamically
  const profitLabelText = `Profit Amount (${profitMarginPercent}%):`;
  document.getElementById("withGst_profitLabel").textContent = profitLabelText;
  document.getElementById("withoutGst_profitLabel").textContent =
    profitLabelText;
  document.getElementById("hybrid_profitLabel").textContent = profitLabelText;

  // === SECTION 1: Pricing with GST ===
  const withGst_rawMaterial = rawMaterialCostPerCup;
  const withGst_expense = expenseCostPerCup;
  const withGst_gstCredit = gstCreditPerCup;

  // Total cost = raw material + expense (GST credit is separate)
  const withGst_totalCost = withGst_rawMaterial + withGst_expense;

  // Profit calculated on base price + expense (Option B)
  const withGst_profit = withGst_totalCost * (profitMarginPercent / 100);

  // Selling price before GST debit
  const withGst_sellingPrice = withGst_totalCost + withGst_profit;

  // GST debit on selling price (18% on selling price)
  const withGst_gstDebit = withGst_sellingPrice * GST_RATE;

  // Net GST = GST Debit - GST Credit
  const withGst_netGst = withGst_gstDebit - withGst_gstCredit;

  // Final selling price = selling price + GST debit
  const withGst_finalPrice = withGst_sellingPrice + withGst_gstDebit;

  // Display Section 1
  document.getElementById(
    "withGst_rawMaterial"
  ).textContent = `₹${withGst_rawMaterial.toFixed(4)}`;
  document.getElementById(
    "withGst_expense"
  ).textContent = `₹${withGst_expense.toFixed(4)}`;
  document.getElementById(
    "withGst_gstCredit"
  ).textContent = `₹${withGst_gstCredit.toFixed(4)}`;
  document.getElementById(
    "withGst_totalCost"
  ).textContent = `₹${withGst_totalCost.toFixed(4)}`;
  document.getElementById(
    "withGst_profit"
  ).textContent = `₹${withGst_profit.toFixed(4)}`;
  document.getElementById(
    "withGst_sellingPrice"
  ).textContent = `₹${withGst_sellingPrice.toFixed(4)}`;
  document.getElementById(
    "withGst_gstDebit"
  ).textContent = `₹${withGst_gstDebit.toFixed(4)}`;
  document.getElementById(
    "withGst_netGst"
  ).textContent = `₹${withGst_netGst.toFixed(4)}`;
  document.getElementById("withGst_finalPrice").textContent = `₹${(
    Math.ceil(withGst_finalPrice * 100) / 100
  ).toFixed(2)}`;

  // === SECTION 2: Pricing without GST ===
  const withoutGst_rawMaterial = rawMaterialCostPerCup;
  const withoutGst_expense = expenseCostPerCup;
  const withoutGst_totalCost = withoutGst_rawMaterial + withoutGst_expense;
  const withoutGst_profit = withoutGst_totalCost * (profitMarginPercent / 100);
  const withoutGst_finalPrice = withoutGst_totalCost + withoutGst_profit;

  // Display Section 2
  document.getElementById(
    "withoutGst_rawMaterial"
  ).textContent = `₹${withoutGst_rawMaterial.toFixed(4)}`;
  document.getElementById(
    "withoutGst_expense"
  ).textContent = `₹${withoutGst_expense.toFixed(4)}`;
  document.getElementById(
    "withoutGst_totalCost"
  ).textContent = `₹${withoutGst_totalCost.toFixed(4)}`;
  document.getElementById(
    "withoutGst_profit"
  ).textContent = `₹${withoutGst_profit.toFixed(4)}`;
  document.getElementById("withoutGst_finalPrice").textContent = `₹${(
    Math.ceil(withoutGst_finalPrice * 100) / 100
  ).toFixed(2)}`;

  // === SECTION 3: Raw Material with GST + Cup without GST ===
  // Raw material cost including GST
  const hybrid_rawMaterialWithGst = rawMaterialCostPerCup * (1 + GST_RATE);
  const hybrid_expense = expenseCostPerCup;
  const hybrid_totalCost = hybrid_rawMaterialWithGst + hybrid_expense;
  const hybrid_profit = hybrid_totalCost * (profitMarginPercent / 100);
  const hybrid_finalPrice = hybrid_totalCost + hybrid_profit;

  // Display Section 3
  document.getElementById(
    "hybrid_rawMaterialWithGst"
  ).textContent = `₹${hybrid_rawMaterialWithGst.toFixed(4)}`;
  document.getElementById(
    "hybrid_expense"
  ).textContent = `₹${hybrid_expense.toFixed(4)}`;
  document.getElementById(
    "hybrid_totalCost"
  ).textContent = `₹${hybrid_totalCost.toFixed(4)}`;
  document.getElementById(
    "hybrid_profit"
  ).textContent = `₹${hybrid_profit.toFixed(4)}`;
  document.getElementById("hybrid_finalPrice").textContent = `₹${(
    Math.ceil(hybrid_finalPrice * 100) / 100
  ).toFixed(2)}`;

  // === GST Summary Box ===
  document.getElementById(
    "gstCreditSummary"
  ).textContent = `₹${withGst_gstCredit.toFixed(4)}`;
  document.getElementById(
    "gstDebitSummary"
  ).textContent = `₹${withGst_gstDebit.toFixed(4)}`;
  document.getElementById(
    "netGstSummary"
  ).textContent = `₹${withGst_netGst.toFixed(4)}`;

  // Show results section
  document.getElementById("results").classList.add("show");
}

// Add event listeners to inputs for real-time calculation
document.addEventListener("DOMContentLoaded", function () {
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input) => {
    input.addEventListener("input", calculate);
  });
});
