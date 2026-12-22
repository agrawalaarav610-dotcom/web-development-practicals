const firstNumber = document.querySelector('#firstNumber');
const secondNumber = document.querySelector('#secondNumber');
const result = document.querySelector('#result');
function calculate(operation) {
  const first = Number(firstNumber.value); const second = Number(secondNumber.value);
  if (firstNumber.value === '' || secondNumber.value === '') { result.textContent = 'Please enter both numbers.'; return; }
  if (operation === 'divide' && second === 0) { result.textContent = 'A number cannot be divided by zero.'; return; }
  const values = { add:first + second, subtract:first - second, multiply:first * second, divide:first / second };
  result.textContent = `Result: ${values[operation]}`;
}
document.querySelectorAll('[data-operation]').forEach((button) => button.addEventListener('click', () => calculate(button.dataset.operation)));
