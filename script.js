// Hardcoded values
const RAW_MATERIAL_COST_PER_KG = 152;
const TOTAL_EXPENSE = 1000000; // 10 lakh
const CUPS_MANUFACTURED = 7000000; // 70 lakh

// Calculate on page load
window.onload = function () {
  calculate();
};

function calculate() {
  // Get grammage input
  const grammage = parseFloat(document.getElementById("grammage").value) || 0;

  // Calculate costs using hardcoded values
  const costPerGram = RAW_MATERIAL_COST_PER_KG / 1000; // ₹0.152 per gram
  const rawMaterialCostPerCup = grammage * costPerGram;
  const expenseCostPerCup = TOTAL_EXPENSE / CUPS_MANUFACTURED;
  const totalCostPerCup = rawMaterialCostPerCup + expenseCostPerCup;

  // Display only total cost per cup
  document.getElementById(
    "totalCost"
  ).textContent = `₹${totalCostPerCup.toFixed(4)}`;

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
