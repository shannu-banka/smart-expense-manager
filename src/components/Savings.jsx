import useStored from '../hooks/useStored'

function Savings() {
  const [goals, setGoals] = useStored('goals', [])

  function addGoal(e) {
    e.preventDefault()
    const { name, target } = e.target.elements
    setGoals([...goals, { id: crypto.randomUUID(), name: name.value, target: Number(target.value), saved: 0 }])
    e.target.reset()
  }

  function addMoney(e, id) {
    e.preventDefault()
    const value = Number(e.target.elements.money.value)
    setGoals(goals.map((g) => (g.id === id ? { ...g, saved: g.saved + value } : g)))
    e.target.reset()
  }

  return (
    <section className="list-card">
      <h2 className="section-title">Savings goals</h2>
      <form className="expense-form" onSubmit={addGoal}>
        <input className="form-input" name="name" placeholder="Goal (new phone...)" required />
        <input className="form-input" name="target" type="number" min="1" placeholder="Target amount" required />
        <button className="btn btn-primary">Add Goal</button>
      </form>
      {goals.map((g) => (
        <div key={g.id} className="goal">
          <strong>{g.name}</strong> ₹{g.saved.toLocaleString('en-IN')} of ₹{g.target.toLocaleString('en-IN')}
          <div className="progress"><div style={{ width: Math.min((g.saved / g.target) * 100, 100) + '%', background: '#2d8a5f' }} /></div>
          {g.saved >= g.target && <p>🎉 Goal reached. Great work!</p>}
          <form className="form-actions" onSubmit={(e) => addMoney(e, g.id)}>
            <input className="form-input" name="money" type="number" min="1" placeholder="Add money" required />
            <button className="btn btn-primary">Save</button>
            <button type="button" className="btn-ghost btn-delete" onClick={() => setGoals(goals.filter((x) => x.id !== g.id))}>Delete</button>
          </form>
        </div>
      ))}
    </section>
  )
}

export default Savings
