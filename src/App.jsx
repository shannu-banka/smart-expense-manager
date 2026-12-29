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
        <div className="app-container">
            <Header />
            <Dashboard expenses={expenses}  />
            <div className="app-grid">
             <ExpenseForm key={editing?.id ?? 'new'} editing={editing} onAdd={addExpense} onUpdate={updateExpense} onDone={() => setEditing(null)} />
                <ExpenseList expenses={expenses} onEdit={setEditing}
                onDelete={(id) => { deleteExpense(id); if (editing?.id === id) setEditing(null) }} />
             </div>
        </div>
    </>
  )
}

export default App