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

function App() {
  const { expenses, addExpense, deleteExpense, updateExpense, editing, setEditing } = useExpenses()
  const { income, addIncome, updateIncome, deleteIncome } = useIncome()

  const { budget, setBudget } = useBudget()

  return (
    <div className="app-container">
      <Header />
      <Dashboard expenses={expenses} />
      <Summary income={income} expenses={expenses} />
      <Budget expenses={expenses} budget={budget} onSave={setBudget} />
      <div className="app-grid">
        <ExpenseForm key={editing?.id ?? 'new'} editing={editing} onAdd={addExpense} onUpdate={updateExpense} onDone={() => setEditing(null)} />
        <ExpenseList expenses={expenses} onEdit={setEditing}
          onDelete={(id) => { deleteExpense(id); if (editing?.id === id) setEditing(null) }} />
      </div>
      <Income income={income} onAdd={addIncome} onUpdate={updateIncome} onDelete={deleteIncome} />
      <History income={income} expenses={expenses} />
    </div>
  )
}

export default App
