// This file contains JavaScript code for the Watt Wize project, handling user interactions and dynamic content updates.

document.addEventListener('DOMContentLoaded', function() {
    const calculateButton = document.getElementById('calculate-savings');
    const resultContainer = document.getElementById('result');

    calculateButton.addEventListener('click', function() {
        const acUsage = parseFloat(document.getElementById('ac-usage').value) || 0;
        const acCostPerKWh = parseFloat(document.getElementById('ac-cost-per-kwh').value) || 0;
        const daysInMonth = 30; // Assuming a month has 30 days

        // Calculate monthly savings if the AC is not used
        const monthlySavings = (acUsage * acCostPerKWh * daysInMonth).toFixed(2);

        // Display the result
        resultContainer.innerHTML = `By not using the air conditioner, you could save $${monthlySavings} this month.`;
    });
});