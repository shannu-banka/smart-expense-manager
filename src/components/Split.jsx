import useStored from '../hooks/useStored'

// work out who should pay whom, in paise to avoid decimal errors
function settle(people, bill) {
  const paid = people.map((p) => Math.round(Number(p.paid || 0) * 100))
  const total = Math.round(Number(bill || 0) * 100)
  const left = total - paid.reduce((a, b) => a + b, 0) // not yet covered
  const share = Math.floor(total / people.length)
  const extra = total - share * people.length
  const balance = people.map((p, i) => ({ name: p.name || `Person ${i + 1}`, paid: paid[i], share: share + (i < extra ? 1 : 0), left: paid[i] - share - (i < extra ? 1 : 0) }))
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
  // whatever people still owe after paying each other goes to the bill
  const rupees = (paise) => '₹' + (paise / 100).toLocaleString('en-IN')
  for (const p of balance) {
    if (p.left < 0) steps.push(`${p.name} pays ${rupees(-p.left)} to the bill`)
    if (p.left > 0) steps.push(`${p.name} gets ${rupees(p.left)} back from the bill`)
  }
  return { total, left, balance, steps }
}

function Split() {
  const blank = () => ({ id: crypto.randomUUID(), name: '', paid: '' })
  const [people, setPeople] = useStored('split', [blank(), blank()])
  const change = (id, field, value) => setPeople(people.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  const [bill, setBill] = useStored('splitTotal', '')
  const { total, left, balance, steps } = settle(people, bill)
  const money = (paise) => '₹' + (paise / 100).toLocaleString('en-IN')

  return (
    <section className="list-card">
      <h2 className="section-title">Split a bill</h2>
      <div className="form-actions">
        <input className="form-input" type="number" min="0" placeholder="Total bill" value={bill} onChange={(e) => setBill(e.target.value)} />
      </div>
      {people.map((p) => (
        <div key={p.id} className="form-actions">
          <input className="form-input" placeholder="Name" value={p.name} onChange={(e) => change(p.id, 'name', e.target.value)} />
          <input className="form-input" type="number" min="0" placeholder="Amount paid" value={p.paid} onChange={(e) => change(p.id, 'paid', e.target.value)} />
          {people.length > 2 && <button className="btn-ghost btn-delete" onClick={() => setPeople(people.filter((x) => x.id !== p.id))}>✕</button>}
        </div>
      ))}
      <div className="form-actions">
        <button className="btn btn-primary" onClick={() => setPeople([...people, blank()])}>Add person</button>
        <button className="btn btn-secondary" onClick={() => { setPeople([blank(), blank()]); setBill('') }}>New bill</button>
      </div>
      {total > 0 && (
        <>
          {balance.map((p, i) => (
            <p key={people[i].id}><strong>{p.name}</strong>: paid {money(p.paid)}, share {money(p.share)}</p>
          ))}
          {left > 0 && <p role="alert">{money(left)} of the bill is still unpaid.</p>}
          {left < 0 && <p role="alert">Paid {money(-left)} more than the bill.</p>}
          <h2 className="section-title">Who pays whom</h2>
          {steps.length === 0 ? <p>All settled 🎉</p> : steps.map((step, i) => <p key={i}>{step}</p>)}
        </>
      )}
    </section>
  )
}

export default Split
