import useStored from '../hooks/useStored'

// work out who should pay whom, in paise to avoid decimal errors
function settle(people) {
  const paid = people.map((p) => Math.round(Number(p.paid || 0) * 100))
  const total = paid.reduce((a, b) => a + b, 0)
  const share = Math.floor(total / people.length)
  const extra = total - share * people.length
  const balance = people.map((p, i) => ({ name: p.name || `Person ${i + 1}`, left: paid[i] - share - (i < extra ? 1 : 0) }))
  const owes = balance.filter((p) => p.left < 0)
  const gets = balance.filter((p) => p.left > 0)
  const steps = []
  for (const from of owes) {
    for (const to of gets) {
      const pay = Math.min(-from.left, to.left)
      if (pay > 0) {
        steps.push(`${from.name} pays ${to.name} ₹${(pay / 100).toLocaleString('en-IN')}`)
        from.left += pay
        to.left -= pay
      }
    }
  }
  return { total: total / 100, steps }
}

function Split() {
  const blank = () => ({ id: crypto.randomUUID(), name: '', paid: '' })
  const [people, setPeople] = useStored('split', [blank(), blank()])
  const change = (id, field, value) => setPeople(people.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  const { total, steps } = settle(people)

  return (
    <section className="list-card">
      <h2 className="section-title">Split a bill</h2>
      {people.map((p) => (
        <div key={p.id} className="form-actions">
          <input className="form-input" placeholder="Name" value={p.name} onChange={(e) => change(p.id, 'name', e.target.value)} />
          <input className="form-input" type="number" min="0" placeholder="Paid" value={p.paid} onChange={(e) => change(p.id, 'paid', e.target.value)} />
          {people.length > 2 && <button className="btn-ghost btn-delete" onClick={() => setPeople(people.filter((x) => x.id !== p.id))}>✕</button>}
        </div>
      ))}
      <div className="form-actions">
        <button className="btn btn-primary" onClick={() => setPeople([...people, blank()])}>Add person</button>
        <button className="btn btn-secondary" onClick={() => setPeople([blank(), blank()])}>New bill</button>
      </div>
      <p><strong>Total: ₹{total.toLocaleString('en-IN')}</strong></p>
      {steps.map((step) => <p key={step}>{step}</p>)}
    </section>
  )
}

export default Split
