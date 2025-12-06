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

  // Calculate raw material cost per cup
  const rawMaterialCostPerCup = grammage * costPerGram;

  // Calculate expense cost per cup
  const expenseCostPerCup = totalExpense / cupsManufactured;

  // Calculate total cost per cup
  const totalCostPerCup = rawMaterialCostPerCup + expenseCostPerCup;

  // Display cost per gram (below raw material kg cost input)
  document.getElementById("gramCost").textContent = `₹${costPerGram.toFixed(
    4
  )}`;

  // Display results
  document.getElementById(
    "rawMaterialCost"
  ).textContent = `₹${rawMaterialCostPerCup.toFixed(4)}`;
  document.getElementById(
    "expenseCost"
  ).textContent = `₹${expenseCostPerCup.toFixed(4)}`;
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
