
import Dashboard from './components/Dashboard'
import ExpenseList from './components/ExpenseList'
import useExpenses from './hooks/useExpenses'
import Header from './components/Header';
import ExpenseForm from "./components/ExpenseForm.jsx";
import './App.css'

function App() {
    const { expenses, addExpense, deleteExpense, updateExpense, editing, setEditing} = useExpenses()
  return (
    <>
      <Header />
        <Dashboard expenses={expenses}  />
        <ExpenseForm
            key={editing?.id ?? 'new'}
            editing={editing}
            onAdd={addExpense}
            onUpdate={updateExpense}
            onDone={() => setEditing(null)}
        />
        <ExpenseList expenses={expenses} onDelete={deleteExpense} onEdit={setEditing} />
    </>
  )
}

export default App
