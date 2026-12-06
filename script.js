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
showTotalExpenses.textContent = totalExpenses;
const expenseList = document.getElementById("expense-list");
expenses.forEach((expense) => {
  const item = document.createElement("li");
  item.textContent = `${expense.description} : ${expense.amount}`;
  expenseList.appendChild(item);
});
