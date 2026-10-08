// Constants
const income = document.getElementById("income");
const rent = document.getElementById("rent");
const bills = document.getElementById("bills");

/**
 * Updates the loading bar each time a value is changed.
 */
function updateBudgetBar() {

    const income_value = parseFloat(income.value) || 0;
    const rent_value = parseFloat(rent.value) || 0;
    const bills_value = parseFloat(bills.value) || 0;

    const rentPercentage = Math.min((rent_value / income_value) * 100, 100);
    const billsPercentage = Math.min((bills_value / income_value) * 100, 100);
    const leftoverPercentage = Math.max(0, 100 - rentPercentage - billsPercentage);

    document.getElementById("bar-rent").style.width = `${rentPercentage}%`;
    document.getElementById("bar-bills").style.width = `${billsPercentage}%`;
    document.getElementById("bar-leftover").style.width = `${leftoverPercentage}%`;
}

//--Events--
income.addEventListener("input", updateBudgetBar);
rent.addEventListener("input", updateBudgetBar);
bills.addEventListener("input", updateBudgetBar);


