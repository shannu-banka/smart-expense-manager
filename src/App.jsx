import useExpenses from './hooks/useExpenses'
import Header from './components/Header';
import ExpenseForm from "./components/ExpenseForm.jsx";
import './App.css'

function App() {

  return (
    <>
      <Header />
      <ExpenseForm />
    </>
  )
}

export default App
