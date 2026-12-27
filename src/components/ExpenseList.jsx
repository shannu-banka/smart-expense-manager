function ExpenseList({expenses,onDelete,onEdit}) {
    return(
        <ul>
            {expenses.map((item) => (
                <li key={item.id}>{item.name}-₹{item.amount}-{item.category}-{item.date}
                    <button onClick={()=>onDelete(item.id)}>Delete</button>
                    <button onClick={()=>onEdit(item)}>Edit</button>
                </li>
            ))}
        </ul>
    )
}
export default ExpenseList