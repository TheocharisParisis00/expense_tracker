# Expense Tracker

A browser-based expense tracker built with HTML, CSS, and vanilla JavaScript. Add everyday expenses, edit or delete entries, and see the total update as you go.

## Features

- Record a description, amount, category, and date for each expense.
- Edit an existing expense using the same form used to add one.
- View expenses in a table and delete individual entries.
- See the total recalculate after each addition, edit, or deletion.
- Switch between light and dark themes. Theme transitions respect the system’s reduced-motion preference.

## Run locally

Clone the repository:

```bash
git clone https://github.com/TheocharisParisis00/expense_tracker.git
cd expense_tracker
```

Open `index.html` in your browser. The app runs without a build step or external dependencies.

The app starts with sample expenses. Changes are kept in memory and reset when the page reloads.

## Project files

| File         | Purpose                                                                     |
| ------------ | --------------------------------------------------------------------------- |
| `index.html` | Expense form, total, table, and theme button                                |
| `style.css`  | Responsive layout, color palettes, and theme transitions                    |
| `script.js`  | Expense operations, table rendering, total calculation, and theme switching |
