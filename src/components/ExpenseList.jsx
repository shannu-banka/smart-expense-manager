function ExpenseList({expenses}) {
    return(
        <ul>
            {expenses.map((item,index) => (
                <li key={index}>{item.name}-₹{item.amount}-{item.category}-{item.date}</li>
            ))}
        </ul>
    )
}
export default ExpenseList