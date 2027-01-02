import Summary from "./components/Summary.jsx";
import useIncome from "./hooks/useIncome.js";
import Income from "./components/income.jsx";
import Dashboard from './components/Dashboard'
import ExpenseList from './components/ExpenseList'
import History from './components/History'
import useExpenses from './hooks/useExpenses'
import Header from './components/Header';
import ExpenseForm from "./components/ExpenseForm.jsx";
import './App.css'

function App() {
    const { expenses, addExpense, deleteExpense, updateExpense, editing, setEditing} = useExpenses()
    const {income,addIncome,deleteIncome,updateIncome} = useIncome()
  return (
        <div className="app-container">
            <Header />
            <Dashboard expenses={expenses}  />
            <Summary income={income} expenses={expenses} />
            <div className="app-grid">
             <ExpenseForm key={editing?.id ?? 'new'} editing={editing} onAdd={addExpense} onUpdate={updateExpense} onDone={() => setEditing(null)} />
                <ExpenseList expenses={expenses} onEdit={setEditing}
                onDelete={(id) => { deleteExpense(id); if (editing?.id === id) setEditing(null) }} />
             </div>
            <Income income={income} onAdd={addIncome} onDelete={deleteIncome} onUpdate={updateIncome}/>
            <History income={income} expenses={expenses} />

        </div>
  )
}

export default App