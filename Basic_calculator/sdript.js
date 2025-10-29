class Calculator {
  constructor(prevEl, currEl) {
    this.prevEl = prevEl;
    this.currEl = currEl;
    this.clear();
  }

  clear() {
    this.currentOperand = '';
    this.previousOperand = '';
    this.operation = undefined;
    this.shouldResetScreen = false;
  }

  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
  }

  appendNumber(number) {
    if (number === '.' && this.currentOperand.includes('.')) return;
    this.currentOperand = this.currentOperand.toString() + number.toString();
  }

  chooseOperation(op) {
    if (this.currentOperand === '') return;
    if (this.previousOperand !== '') {
      this.compute();
    }
    this.operation = op;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '';
    this.shouldResetScreen = true;
  }

  compute() {
    let result;
    const prev = parseFloat(this.previousOperand);
    const curr = parseFloat(this.currentOperand);
    if (isNaN(prev) || isNaN(curr)) return;

    switch (this.operation) {
      case '+': result = prev + curr; break;
      case '−': result = prev - curr; break;
      case '×': result = prev * curr; break;
      case '÷': result = prev / curr; break;
      default: return;
    }

    this.currentOperand = result;
    this.operation = undefined;
    this.previousOperand = '';
    this.shouldResetScreen = true;
  }

  getDisplayNumber(num) {
    const stringNumber = num.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    if (isNaN(integerDigits)) {
      integerDisplay = '';
    } else {
      integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
    }
    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  updateDisplay() {
    if (this.shouldResetScreen) {
      this.currEl.textContent = this.currentOperand === '' ? '0' : this.getDisplayNumber(this.currentOperand);
      this.shouldResetScreen = false;
    } else {
      this.currEl.textContent = this.currentOperand === '' ? '0' : this.getDisplayNumber(this.currentOperand);
    }

    if (this.operation != null) {
      this.prevEl.textContent = `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
    } else {
      this.prevEl.textContent = this.previousOperand ? this.getDisplayNumber(this.previousOperand) : '';
    }
  }
}

// ==== DOM Elements ====
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-action="equals"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const clearButton = document.querySelector('[data-action="clear"]');
const previousOperandEl = document.getElementById('previousOperand');
const currentOperandEl = document.getElementById('currentOperand');

// ==== Initialize Calculator ====
const calculator = new Calculator(previousOperandEl, currentOperandEl);

// ==== Event Listeners ====
numberButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    calculator.appendNumber(btn.textContent);
    calculator.updateDisplay();
  });
});

operationButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    calculator.chooseOperation(btn.textContent);
    calculator.updateDisplay();
  });
});

equalsButton.addEventListener('click', () => {
  calculator.compute();
  calculator.updateDisplay();
});

clearButton.addEventListener('click', () => {
  calculator.clear();
  calculator.updateDisplay();
});

deleteButton.addEventListener('click', () => {
  calculator.delete();
  calculator.updateDisplay();
});

// ==== Keyboard Support ====
document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') {
    calculator.appendNumber(e.key);
  }
  if (e.key === '.') {
    calculator.appendNumber('.');
  }
  if (e.key === '=' || e.key === 'Enter') {
    calculator.compute();
  }
  if (e.key === 'Backspace') {
    calculator.delete();
  }
  if (e.key === 'Escape') {
    calculator.clear();
  }
  if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
    let op = e.key;
    if (op === '*') op = '×';
    if (op === '/') op = '÷';
    calculator.chooseOperation(op);
  }
  calculator.updateDisplay();
});