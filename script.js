let curentInput = '0';
let operator = null;
let firstOperand = null;
let secondOperand = null;
let shouldResetScreen = false;

const input = document.querySelector('.inp');
const numbersBtn = document.querySelectorAll('.btn.number');
const operatorBtn = document.querySelectorAll('.btn.operator');
const equal = document.querySelector('.btn.equal');
const dec = document.querySelector('.btn.dec');
const clearBut = document.querySelector('.btn.clear');

updateInput();

numbersBtn.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.textContent);
        updateInput();
    });
});

operatorBtn.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperator(button.textContent);
    });
});

equal.addEventListener('click', () => {
    calculate();
    updateInput();
})

clearBut.addEventListener('click', () => {
    clear();
    updateInput();
})

dec.addEventListener('click', () => {
    addDec();
    updateInput();
})

function updateInput() {
    input.value = curentInput.toString().slice(0, 12);
}

function appendNumber(number) {
    if (curentInput === '0' || shouldResetScreen) {
        resetScreen();
    }
    curentInput += number;
}

function resetScreen() {
    curentInput = '';
    shouldResetScreen = false;
}

function chooseOperator(op) {
    firstOperand = parseFloat(curentInput);
    operator = op;
    shouldResetScreen = true;
}

function calculate() {
    secondOperand = parseFloat(curentInput);
    let res = 0;

    switch(operator) {
        case '+':
            res = firstOperand + secondOperand;
            break;
        case '-':
            res = firstOperand - secondOperand;
            break;
        case '*':
            res = firstOperand * secondOperand;
            break;
        case '/':
            res = firstOperand / secondOperand;
            if (secondOperand === 0) {
                alert('Ошибка: деление на ноль!');
                clear();
                return;
            }
            break;
        case '%':
            res = firstOperand % secondOperand;
            break;
        default: 
            return;
    }
    curentInput = res.toString();
    operator = null;
}

function clear() {
    curentInput = '0';
    operator = null;
    firstOperand = null;
    shouldResetScreen = false;
}

function addDec() {
    if (shouldResetScreen) resetScreen();
    if (curentInput === '') {
        curentInput = '0';
    }
    if (!curentInput.includes('.')) {
        curentInput += '.';
    }
}