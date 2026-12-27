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
        <ExpenseForm
            key={editing?.id ?? 'new'}
            editing={editing}
            onAdd={addExpense}
            onUpdate={updateExpense}
            onDone={() => setEditing(null)}
        />
        <p>Total items:{expenses.length}</p>
        <ExpenseList expenses={expenses} onDelete={deleteExpense} onEdit={setEditing} />
        <p>Editing:{editing?.name}</p>
    </>
  )
}

export default App
