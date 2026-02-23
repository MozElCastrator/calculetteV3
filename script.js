let currentInput = '0';
let previousInput = '';
let operator = null;
const display = document.getElementById('display');

function updateDisplay() {
    display.innerText = currentInput;
}

function appendNumber(number) {
    if (currentInput === '0') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(op) {
    // Si on a déjà un opérateur en attente, on calcule le résultat d'abord
    if (operator !== null && currentInput !== '0') {
        calculate();
    }
    previousInput = currentInput;
    currentInput = '0';
    operator = op;
}

function calculate() {
    if (operator === null || previousInput === '') return;

    let result = 0;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (operator === '+') {
        result = prev + current;
    } else if (operator === '-') {
        result = prev - current;
    }

    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}
