const display = document.getElementById("display");

function appendNumber(number) {
    if (display.value === "0" || display.value === "Error") {
        display.value = number;
    } else {
        display.value += number;
    }
}

function appendOperator(operator) {
    if (display.value !== "" && display.value !== "Error") {
        // Prevent adding multiple operators side-by-side
        const lastChar = display.value.slice(-1);
        if (["+", "-", "*", "/"].includes(lastChar)) {
            display.value = display.value.slice(0, -1) + operator;
        } else {
            display.value += operator;
        }
    }
}

function clearDisplay() {
    display.value = "0";
}

function calculate() {
    try {
        // eval() will process the string math like "2*2" and output 4
        if (display.value !== "") {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = "Error";
    }
}