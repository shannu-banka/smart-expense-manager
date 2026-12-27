function ExpenseList({expenses,onDelete}) {
    return(
        <ul>
            {expenses.map((item,index) => (
                <li key={item.id}>{item.name}-₹{item.amount}-{item.category}-{item.date}<button onClick={()=>onDelete(item.id)}>Delete</button>
                </li>
            ))}
        </ul>
    )
}
export default ExpenseList