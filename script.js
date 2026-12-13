
const displayInput = document.getElementById("display");

const numberKeys = document.querySelectorAll(".number");
const operationKeys = document.querySelectorAll(".operation");
const utilityKeys = document.querySelectorAll(".utility");

const equalsBtn = document.querySelector('[data-action="calculate"]');

displayInput.value = "";
let justCalculated = false;


// Handle number buttons
numberKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        const val = event.currentTarget.dataset.value;
        updateDisplay(val);
    });
});


// Handle operation buttons
operationKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        const val = event.currentTarget.dataset.value;
        updateDisplay(val);
    });
});


// Handle utility buttons
utilityKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        const action = event.currentTarget.dataset.action;

        switch (action) {
            case "clear":
                clearDisplay();
                break;

            case "delete":
                deleteLast();
                break;

            case "percentage":
                percentage();
                break;

            case "sign":
                toggleSign();
                break;
        }
    });
});


// Handle equals button
equalsBtn.addEventListener("click", () => {
    calculate();
});


// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Number and decimal input
    if ((key >= "0" && key <= "9") || key === ".") {
        updateDisplay(key);
        return;
    }

    // Mathematical operators
    else if (["+", "-", "*", "/"].includes(key)) {
        updateDisplay(key);
        return;
    }

    // Special keys
    switch (key) {

        case "Enter":
        case "=":
            event.preventDefault();
            calculate();
            break;

        case "Backspace":
            event.preventDefault();
            deleteLast();
            break;

        case "Escape":
            clearDisplay();
            break;

        case "%":
            percentage();
            break;

        case "n":
        case "N":
            toggleSign();
            break;
    }
});


// Update calculator display
function updateDisplay(val) {

    if (justCalculated) {

        if (
            ["*", "+", "/", "-"].includes(val) &&
            displayInput.value !== "Error"
        ) {
            // Preserve previous result
        } else {
            clearDisplay();
        }
    }

    displayInput.value += val;
    justCalculated = false;
}


// Clear display
function clearDisplay() {
    displayInput.value = "";
    justCalculated = false;
}


// Delete last character
function deleteLast() {
    displayInput.value = displayInput.value.slice(0, -1);
    justCalculated = false;
}


// Percentage
function percentage() {

    if (!displayInput.value || displayInput.value === "Error") {
        return;
    }

    const result = Number(displayInput.value) / 100;

    displayInput.value = String(result);
    justCalculated = true;
}


// Toggle positive/negative sign
function toggleSign() {

    if (!displayInput.value || displayInput.value === "Error") {
        return;
    }

    const result = Number(displayInput.value) * (-1);

    displayInput.value = String(result);
    justCalculated = true;
}


// Calculate expression
function calculate() {

    const expression = displayInput.value;

    if (expression === "" || expression === "Error") {
        return;
    }

    try {
        const result = math.evaluate(expression);

        displayInput.value = math.format(result);
        justCalculated = true;

    } catch (error) {
        displayInput.value = "Error";
        justCalculated = true;
    }
}
