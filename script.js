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

const expenseList = document.getElementById("expense-list");
const expenseForm = document.getElementById("expense-form");
const showTotalExpenses = document.getElementById("expense-total");
const submitButton = expenseForm.querySelector('button[type="submit"]');
const themeToogle = document.getElementById("theme-toogle");
let editingExpenseId = null;
//Functions
function renderExpenses() {
  expenseList.textContent = "";
  expenses.forEach((expense) => {
    const row = document.createElement("tr");
    const descriptionCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const actiondCell = document.createElement("td");
    const deleteButton = document.createElement("Button");
    const editbutton = document.createElement("Button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    editbutton.type = "Button";
    editbutton.textContent = "Edit";
    descriptionCell.textContent = expense.description;
    amountCell.textContent = expense.amount;
    dateCell.textContent = expense.date;
    actiondCell.appendChild(deleteButton);
    actiondCell.appendChild(editbutton);
    row.appendChild(descriptionCell);
    row.appendChild(amountCell);
    row.appendChild(dateCell);
    row.appendChild(actiondCell);
    expenseList.appendChild(row);

    deleteButton.addEventListener("click", () => {
      deleteExpense(expense.id);
    });
    editbutton.addEventListener("click", () => {
      editExpense(expense.id);
    });
  });
  const totalExpenses = expenses.reduce((total, expenses) => {
    return total + expenses.amount;
  }, 0);
  showTotalExpenses.textContent = totalExpenses;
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

function deleteExpense(id) {
  expenses = expenses.filter((expense) => {
    return expense.id !== id;
  });
  renderExpenses();
}

function editExpense(id) {
  const expense = expenses.find((expense) => expense.id === id);
  if (!expense) return;

  editingExpenseId = expense.id;
  document.getElementById("expense-description").value = expense.description;
  document.getElementById("expense-amount").value = expense.amount;
  document.getElementById("expense-category").value = expense.category;
  document.getElementById("expense-date").value = expense.date;

  submitButton.textContent = "Save changes";
}

function resetExpenseForm() {
  expenseForm.reset();
  editingExpenseId = null;
  submitButton.textContent = "Add expen se";
}
function resetExpenseForm() {
  expenseForm.reset();
  editingExpenseId = null;
  submitButton.textContent = "Add expense";
}

// Running Code
themeToogle.addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme === "dark";

  root.dataset.theme = isDark ? "light" : "dark";
  themeToogle.textContent = isDark ? "Dark Mode" : "Ligt Mode";
});
expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const description = document
    .getElementById("expense-description")
    .value.trim();
  const amount = document.getElementById("expense-amount").valueAsNumber;
  const category = document.getElementById("expense-category").value.trim();
  const date = document.getElementById("expense-date").value;
  if (editingExpenseId === null) {
    addExpense(description, amount, category, date);
  } else {
    const expense = expenses.find((item) => item.id === editingExpenseId);
    if (!expense) return;

    expense.description = description;
    expense.amount = amount;
    expense.category = category;
    expense.date = date;
  }

  renderExpenses();
  resetExpenseForm();
});

renderExpenses();
