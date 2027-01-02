import { useState, useEffect } from 'react'
import Chart from './components/Chart'
import Toast from './components/Toast'
import Savings from './components/Savings'
import Split from './components/Split'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Summary from './components/Summary'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Income from './components/Income'
import History from './components/History'
import Budget from './components/Budget'
import useBudget from './hooks/useBudget'
import useExpenses from './hooks/useExpenses'
import useIncome from './hooks/useIncome'
import './App.css'
import './design.css'

function App() {
  const { expenses, addExpense, deleteExpense, updateExpense, editing, setEditing } = useExpenses()
  const { income, addIncome, updateIncome, deleteIncome } = useIncome()

  const { budget, setBudget } = useBudget()

  const [tab, setTab] = useState('home')
  const [toast, setToast] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  // run an action, then show a success message
  const done = (action, text) => (value) => {
    action(value)
    setToast({ text, id: Date.now() })
  }

  function removeExpense(id) {
    deleteExpense(id)
    if (editing?.id === id) setEditing(null)
  }

  return (
    <div className="app-container">
      <Header />
      <button className="btn btn-secondary" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
      </button>
      <nav className="tabs">
        {['home', 'expenses', 'income', 'history', 'savings', 'split'].map((name) => (
          <button key={name} className={tab === name ? 'btn btn-primary' : 'btn btn-secondary'} onClick={() => setTab(name)}>
            {name[0].toUpperCase() + name.slice(1)}
          </button>
        ))}
      </nav>
      <main key={tab} className="screen">
        {tab === 'home' && (
          <>
            <Dashboard expenses={expenses} />
            <Chart expenses={expenses} />
            <Summary income={income} expenses={expenses} />
            <Budget expenses={expenses} budget={budget} onSave={done(setBudget, 'Limit updated')} />
          </>
        )}
        {tab === 'expenses' && (
          <div className="app-grid">
            <ExpenseForm key={editing?.id ?? 'new'} editing={editing} onAdd={done(addExpense, 'Expense added')}
              onUpdate={done(updateExpense, 'Expense updated')} onDone={() => setEditing(null)} />
            <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={done(removeExpense, 'Expense deleted')} />
          </div>
        )}
        {tab === 'income' && (
          <Income income={income} onAdd={done(addIncome, 'Income added')}
            onUpdate={done(updateIncome, 'Income updated')} onDelete={done(deleteIncome, 'Income deleted')} />
        )}
        {tab === 'history' && <History income={income} expenses={expenses} />}
        {tab === 'savings' && <Savings />}
        {tab === 'split' && <Split />}
      </main>
      {/* replace with your feedback email */}
<a className="feedback" href="https://mail.google.com/mail/?view=cm&fs=1&to=projectsshannu@gmail.com
&su=Expense%20app%20feedback" target="_blank" rel="noreferrer">Send feedback</a>      <Toast toast={toast} onDone={() => setToast(null)} />
    </div>
  )
}

export default App
