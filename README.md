# Smart Expense Manager

A simple web app to record daily expenses and see where the money goes.

**Live demo:** https://smart-expense-manager-eta.vercel.app/

## Features

- Add, edit and delete expenses
- Name, amount, category, date and note for each expense
- Total spent and totals by category
- Custom category dropdown
- Data stays after a page reload (saved in the browser)

## Built with

- React and Vite
- JavaScript and CSS
- Browser `localStorage`
- Vercel for hosting

## Run it on your computer

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/shannu-banka/smart-expense-manager.git
cd smart-expense-manager
npm install
npm run dev
```

Then open the `localhost` link shown in the terminal.

## Project structure

```
src/
├── components/   screen parts (header, dashboard, form, list, dropdown)
├── hooks/        expense logic (useExpenses.js)
├── App.jsx       connects the parts
└── main.jsx      starts the app
```

## Good to know

Expenses are stored only in your browser. They do not sync between devices, and clearing browser data removes them.

## Planned

- Income sources and a balance summary
- Backup and restore
- Installable app (PWA)
- Automatic category suggestions

## Author

Shanmukha Srinivas ([@shannu-banka](https://github.com/shannu-banka))
