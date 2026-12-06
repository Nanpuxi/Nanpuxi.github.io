const display = document.getElementById('display');

let expression = '';

function updateDisplay(value) {
  display.textContent = value || '0';
}

function appendValue(value) {
  const operators = ['+', '-', '*', '/'];
  const last = expression.slice(-1);

  if (operators.includes(value)) {
    if (!expression) {
      if (value === '-') expression = '-';
      return updateDisplay(expression);
    }
    if (operators.includes(last)) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  } else if (value === '.') {
    const currentNumber = expression.split(/[+\-*/]/).pop();
    if (!currentNumber.includes('.')) {
      expression += expression && !operators.includes(last) ? '.' : '0.';
    }
  } else {
    if (expression === '0') expression = '';
    expression += value;
  }

  updateDisplay(expression);
}

function calculate() {
  if (!expression) return;

  try {
    if (!/^[-+*/\d.\s]+$/.test(expression)) throw new Error('Invalid expression');

    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error('Invalid result');

    expression = String(Number.parseFloat(result.toFixed(10)));
    updateDisplay(expression);
  } catch (error) {
    updateDisplay('错误');
    expression = '';
  }
}

function clearCalculator() {
  expression = '';
  updateDisplay('0');
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay(expression);
}

document.querySelector('.keys').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.value !== undefined) {
    appendValue(button.dataset.value);
  } else if (button.dataset.action === 'clear') {
    clearCalculator();
  } else if (button.dataset.action === 'backspace') {
    backspace();
  } else if (button.dataset.action === 'calculate') {
    calculate();
  }
});

document.addEventListener('keydown', event => {
  if (/^[0-9.]$/.test(event.key)) {
    appendValue(event.key);
  } else if (['+', '-', '*', '/'].includes(event.key)) {
    appendValue(event.key);
  } else if (event.key === 'Enter' || event.key === '=') {
    event.preventDefault();
    calculate();
  } else if (event.key === 'Backspace') {
    backspace();
  } else if (event.key === 'Escape') {
    clearCalculator();
  }
});
