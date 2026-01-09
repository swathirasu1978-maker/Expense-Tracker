// Select elements
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionList = document.getElementById('transaction-list');

// Track transactions
let transactions = [];

// Listen for form submit
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  const description = descriptionInput.value;
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (!description || !amount) {
    alert("Please enter valid values");
    return;
  }

  const transaction = { description, amount, type };
  transactions.push(transaction);

  addTransactionToList(transaction);
  updateTotals();

  form.reset();
});

// Add transaction to the list
function addTransactionToList(transaction) {
  const li = document.createElement('li');
  li.classList.add(transaction.type);
  li.innerHTML = `${transaction.description} <span>$${transaction.amount}</span>`;
  transactionList.appendChild(li);
}

// Update totals
function updateTotals() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  balanceEl.textContent = (income - expense).toFixed(2);
  incomeEl.textContent = income.toFixed(2);
  expenseEl.textContent = expense.toFixed(2);
}
