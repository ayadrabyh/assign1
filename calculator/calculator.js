
const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentValue = "0";
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;
let expression = "";

function updateDisplay() {
    display.value = expression || currentValue;
}

// إدخال الأرقام
function inputNumber(number) {
    if (currentValue === "Error") {
        clearCalculator();
    }

    if (waitingForSecondValue) {
        currentValue = number;
        waitingForSecondValue = false;
        expression = "";
    } else {
        currentValue = currentValue === "0"
            ? number
            : currentValue + number;
    }

    expression = firstValue !== null && operator
        ? firstValue + " " + operatorSymbol(operator) + " " + currentValue
        : currentValue;

    updateDisplay();
}

// إدخال النقطة العشرية
function inputDecimal() {
    if (waitingForSecondValue) {
        currentValue = "0.";
        waitingForSecondValue = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    expression = firstValue !== null && operator
        ? firstValue + " " + operatorSymbol(operator) + " " + currentValue
        : currentValue;

    updateDisplay();
}

// تحويل الإشارات
function operatorSymbol(op) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[op];
}

// اختيار العملية الحسابية
function chooseOperator(nextOperator) {
    if (currentValue === "Error") return;

    const inputValue = parseFloat(currentValue);

    if (operator && !waitingForSecondValue) {
        calculate();
    } else {
        firstValue = inputValue;
    }

    operator = nextOperator;
    waitingForSecondValue = true;

    expression = firstValue + " " + operatorSymbol(operator);

    updateDisplay();
}

// تنفيذ العملية الحسابية
function calculate() {
    if (operator === null || firstValue === null) return;
    if (waitingForSecondValue) return;

    const secondValue = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = firstValue + secondValue;
            break;

        case "-":
            result = firstValue - secondValue;
            break;

        case "*":
            result = firstValue * secondValue;
            break;

        case "/":
            if (secondValue === 0) {
                currentValue = "Error";
                firstValue = null;
                operator = null;
                waitingForSecondValue = true;
                expression = "";
                updateDisplay();
                return;
            }

            result = firstValue / secondValue;
            break;
    }

    currentValue = String(Number(result.toPrecision(12)));

    firstValue = null;
    operator = null;
    waitingForSecondValue = true;
    expression = "";

    updateDisplay();
}

// مسح الآلة الحاسبة
function clearCalculator() {
    currentValue = "0";
    firstValue = null;
    operator = null;
    waitingForSecondValue = false;
    expression = "";

    updateDisplay();
}

// حذف آخر رقم
function deleteNumber() {
    if (currentValue === "Error" || waitingForSecondValue) {
        currentValue = "0";
        waitingForSecondValue = false;
    } else {
        currentValue = currentValue.length > 1
            ? currentValue.slice(0, -1)
            : "0";
    }

    expression = firstValue !== null && operator
        ? firstValue + " " + operatorSymbol(operator) + " " + currentValue
        : currentValue;

    updateDisplay();
}

// حساب النسبة المئوية
function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);

    expression = firstValue !== null && operator
        ? firstValue + " " + operatorSymbol(operator) + " " + currentValue
        : currentValue;

    updateDisplay();
}

// التعامل مع ضغط الأزرار
buttons.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
        if ("0123456789".includes(value)) {
            inputNumber(value);
        } else {
            chooseOperator(value);
        }
    }

    switch (action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "decimal":
            inputDecimal();
            break;

        case "percent":
            percentage();
            break;

        case "calculate":
            calculate();
            break;
    }
});

// اختصارات لوحة المفاتيح
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if ("0123456789".includes(key) && key.length === 1) {
        inputNumber(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === ".") {
        inputDecimal();
    } else if (key === "%") {
        percentage();
    }
});

// تشغيل الآلة الحاسبة
updateDisplay();
