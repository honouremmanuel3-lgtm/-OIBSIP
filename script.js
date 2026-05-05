// Get elements
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variables to hold the current input and expression
let currentInput = '';
let expression = '';
let lastOperator = false;

// Function to update display
function updateDisplay(value) {
    display.textContent = value;
}

// Function to handle number input
function inputNumber(num) {
    if (lastOperator) {
        currentInput = num;
        lastOperator = false;
    } else {
        currentInput += num;
    }
    updateDisplay(currentInput);
}

// Function to handle operator input
function inputOperator(op) {
    // Map id to operator symbol
    const operators = {
        'add': '+',
        'subtract': '-',
        'multiply': '*',
        'divide': '/'
    };
    const symbol = operators[op] || op;
    if (currentInput !== '' && !lastOperator) {
        expression += currentInput + symbol;
        currentInput = '';
        lastOperator = true;
    } else if (lastOperator) {
        // Replace the last operator
        expression = expression.slice(0, -1) + symbol;
    }
}

// Function to handle decimal point
function inputDecimal() {
    if (!currentInput.includes('.')) {
        if (lastOperator) {
            currentInput = '0.';
            lastOperator = false;
        } else if (currentInput === '') {
            currentInput = '0.';
        } else {
            currentInput += '.';
        }
        updateDisplay(currentInput);
    }
}

// Function to calculate result
function calculate() {
    if (currentInput !== '') {
        expression += currentInput;
    }
    try {
        // Sanitize expression: only allow numbers, operators, and decimal
        const sanitized = expression.replace(/[^0-9+\-*/.]/g, '');
        const result = eval(sanitized);
        if (result === Infinity || result === -Infinity) {
            updateDisplay('undefined');
            currentInput = '';
            expression = '';
            lastOperator = false;
        } else if (isNaN(result)) {
            updateDisplay('Error');
        } else {
            updateDisplay(result);
            currentInput = result.toString();
            expression = '';
            lastOperator = false;
        }
    } catch (e) {
        updateDisplay('Error');
    }
}

// Function to clear
function clearAll() {
    currentInput = '';
    expression = '';
    lastOperator = false;
    updateDisplay('0');
}

// Add event listeners to buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.id;
        if (button.classList.contains('number')) {
            inputNumber(id);
        } else if (button.classList.contains('operator')) {
            inputOperator(id);
        } else if (id === 'equals') {
            calculate();
        } else if (id === 'clear') {
            clearAll();
        } else if (id === 'decimal') {
            inputDecimal();
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key >= '0' && key <= '9') {
        inputNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        inputOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === '.') {
        inputDecimal();
    }
});