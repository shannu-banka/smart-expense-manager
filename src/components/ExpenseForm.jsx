function ExpenseForm(){
    return (
      <form>
          <input type="text" placeholder='Expense Name' required/>
          <input type="number" placeholder='Expense Amount' required/>
          <select>
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="health">Health</option>
            <option value="education">Education</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>
          <textarea placeholder='Note'></textarea>
          <input type="date" placeholder='Expense Date'/>
          <input type="submit" value="Add Expense" />
      </form>
    )
}
export default ExpenseForm