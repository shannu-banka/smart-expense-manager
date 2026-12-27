import ExpenseList from './components/ExpenseList'
import useExpenses from './hooks/useExpenses'
import Header from './components/Header';
import ExpenseForm from "./components/ExpenseForm.jsx";
import './App.css'

function App() {
    const { expenses, addExpense } = useExpenses()
  return (
    <>
      <Header />
      <ExpenseForm onAdd={addExpense} />
      <p>Total items:{expenses.length}</p>
        <ExpenseList expenses={expenses} />
    </>
  )
}

export default App
