const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } else if (value === "=") {
            calculate();
        } else if ("+-*/".includes(value)) {
            appendOperator(value);
        } else {
            appendNumber(value);
        }
    });
});

function appendNumber(num) {
    if (display.innerText === "0") {
        display.innerText = num;
    } else {
        display.innerText += num;
    }
}

function appendOperator(op) {
    const lastChar = display.innerText.slice(-1);
    if ("+-*/".includes(lastChar)) return;
    display.innerText += op;
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

function clearDisplay() {
    display.innerText = "0";
}
