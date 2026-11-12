// ==========================================
// Constants & DOM Elements
// ==========================================
const incomeInput = document.getElementById("income-input");
const rentInput = document.getElementById("rent-input");
const billsInput = document.getElementById("bills-input");
const savingsSlider = document.getElementById("goal-range-input");
const goalOutputText = document.getElementById("goal-output-text");

const labels = {
    rent: document.getElementById("rent-amount-label"),
    bills: document.getElementById("bills-amount-label"),
    savings: document.getElementById("savings-amount-label"),
    leftover: document.getElementById("leftover-amount-label")
};

const barSegments = {
    rent: document.getElementById("bar-rent-segment"),
    bills: document.getElementById("bar-bills-segment"),
    savings: document.getElementById("bar-savings-segment"),
    leftover: document.getElementById("bar-leftover-segment")
};

// ==========================================
// Calculation Helpers
// ==========================================

/**
 * Reads and parses raw input values safely.
 */
function getBudgetValues() {
    return {
        income: parseFloat(incomeInput.value) || 0,
        rent: parseFloat(rentInput.value) || 0,
        bills: parseFloat(billsInput.value) || 0,
        savingsPercent: parseFloat(savingsSlider.value) || 0
    };
}

/**
 * Computes monetary values and true percentages relative to income.
 */
function calculateFinancialMetrics(income, rent, bills, savingsPercent) {
    const savingsAmount = (income * savingsPercent) / 100;
    const totalExpenses = rent + bills + savingsAmount;
    const leftoverAmount = income - totalExpenses;

    const rentPercent = income > 0 ? (rent / income) * 100 : 0;
    const billsPercent = income > 0 ? (bills / income) * 100 : 0;
    const leftoverPercent = income > 0 ? (leftoverAmount / income) * 100 : 0;

    return {
        savingsAmount,
        totalExpenses,
        leftoverAmount,
        rentPercent,
        billsPercent,
        savingsPercent,
        leftoverPercent
    };
}

/**
 * Determines progress bar widths, scaling them down if expenses exceed 100%.
 */
function calculateBarWidths(metrics, income) {
    if (income <= 0) {
        return { rent: 0, bills: 0, savings: 0, leftover: 100 };
    }

    if (metrics.totalExpenses > income) {
        const scale = income / metrics.totalExpenses;
        return {
            rent: metrics.rentPercent * scale,
            bills: metrics.billsPercent * scale,
            savings: metrics.savingsPercent * scale,
            leftover: 0
        };
    }

    return {
        rent: metrics.rentPercent,
        bills: metrics.billsPercent,
        savings: metrics.savingsPercent,
        leftover: Math.max(0, metrics.leftoverPercent)
    };
}

// ==========================================
// UI Rendering Functions
// ==========================================

/**
 * Updates text content for all amount labels.
 */
function updateLabels(metrics, rawRent, rawBills) {
    labels.rent.innerText = `€${rawRent} (${Math.round(metrics.rentPercent)}%)`;
    labels.bills.innerText = `€${rawBills} (${Math.round(metrics.billsPercent)}%)`;
    labels.savings.innerText = `€${metrics.savingsAmount.toFixed(2)} (${Math.round(metrics.savingsPercent)}%)`;

    if (metrics.leftoverAmount < 0) {
        labels.leftover.innerText = `-€${Math.abs(metrics.leftoverAmount).toFixed(2)} (Over budget!)`;
    } else {
        labels.leftover.innerText = `€${metrics.leftoverAmount.toFixed(2)} (${Math.round(metrics.leftoverPercent)}%)`;
    }
}

/**
 * Updates the visual widths of the progress bar segments.
 */
function updateBarWidths(widths) {
    barSegments.rent.style.width = `${widths.rent}%`;
    barSegments.bills.style.width = `${widths.bills}%`;
    barSegments.savings.style.width = `${widths.savings}%`;
    barSegments.leftover.style.width = `${widths.leftover}%`;
}

/**
 * Main orchestration function to update everything.
 */
function updateBudgetBar() {
    const { income, rent, bills, savingsPercent } = getBudgetValues();
    const metrics = calculateFinancialMetrics(income, rent, bills, savingsPercent);
    const widths = calculateBarWidths(metrics, income);

    updateLabels(metrics, rent, bills);
    updateBarWidths(widths);
}

/**
 * Handles savings slider text update and triggers budget re-calculation.
 */
function changeSavingsLabel() {
    goalOutputText.innerText = `${savingsSlider.value}%`;
    updateBudgetBar();
}

// ==========================================
// Event Listeners & Initialization
// ==========================================
incomeInput.addEventListener("input", updateBudgetBar);
rentInput.addEventListener("input", updateBudgetBar);
billsInput.addEventListener("input", updateBudgetBar);
savingsSlider.addEventListener("input", changeSavingsLabel);


// Modal Elements
const loginButton = document.getElementById("login-button");
const loginModal = document.getElementById("login-modal");
const closeModalButton = document.getElementById("close-modal-button");
const loginForm = document.getElementById("login-form");

// Modal Control Functions
function openModal() {
    loginModal.removeAttribute("hidden");
    loginModal.setAttribute("aria-hidden", "false");
    document.getElementById("login-identity").focus();
}

function closeModal() {
    loginModal.setAttribute("hidden", "");
    loginModal.setAttribute("aria-hidden", "true");
}

// Close modal when clicking on backdrop
loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !loginModal.hasAttribute("hidden")) {
        closeModal();
    }
});

// Prevent form default submission
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    closeModal();
});

// Event Listeners for the button
loginButton.addEventListener("click", openModal);
closeModalButton.addEventListener("click", closeModal);
// Initial call on page load
updateBudgetBar();