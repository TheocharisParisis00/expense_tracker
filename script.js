let expenses = [
  {
    id: 1,
    description: "Coffe",
    amount: 3.5,
    category: "Food",
    date: "2026-12-06",
  },
  {
    id: 3,
    description: "Lunch",
    amount: 11,
    category: "Food",
    date: "2026-12-06",
  },
  {
    id: 2,
    description: "Dinner",
    amount: 14,
    category: "Food",
    date: "2026-12-06",
  },
];
const totalExpenses = expenses.reduce((total, expenses) => {
  return total + expenses.amount;
}, 0);
const showTotalExpenses = document.getElementById("expense-total");
const expenseList = document.getElementById("expense-list");
const expenseForm = document.getElementById("expense-form");

//Functions
function renderExpenses() {
  expenseList.textContent = "";
  expenses.forEach((expense) => {
    const item = document.createElement("li");
    item.textContent = `${expense.description} : ${expense.amount} , ${expense.date}`;
    expenseList.appendChild(item);
  });
}
function addExpense(description, amount, category, date) {
  const newExpense = {
    id: Date.now(),
    description: description,
    amount: amount,
    category: category,
    date: date,
  };
  expenses.push(newExpense);
}

// Running Code
expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const description = document
    .getElementById("expense-description")
    .value.trim();
  const amount = document.getElementById("expense-amount").valueAsNumber;
  const category = document.getElementById("expense-category").value.trim();
  const date = document.getElementById("expense-date").value;
  addExpense(description, amount, category, date);
  renderExpenses();
  expenseForm.reset();
});
showTotalExpenses.textContent = totalExpenses;
renderExpenses();
addExpense("Bus ticket", 1.2, "Transport", "2026-12-06");
renderExpenses();
