import { useState } from 'react'

export default function ExpenseForm({ onSubmit }) {
  const initial = { amount: '', category: '', description: '', date: '' }
  const [expense, setExpense] = useState(initial)

  const handleChange = (e) => {
    const { name, value } = e.target
    setExpense((prev) => ({ ...prev, [name]: value }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!expense.amount || !expense.category || !expense.date) return
    onSubmit({ ...expense, amount: Number(expense.amount) })
    setExpense(initial)
  }

  const fieldStyle = { width: '100%', padding: '0.5rem', margin: '0.3rem 0', borderRadius: '0.35rem', border: '1px solid #cbd5e1' }

  return (
    <form onSubmit={submit} style={{ marginBottom: '1rem', display: 'grid', gap: '0.7rem' }}>
      <h2>New Expense</h2>
      <input value={expense.amount} onChange={handleChange} name="amount" type="number" step="0.01" required placeholder="Amount" style={fieldStyle} />
      <input value={expense.category} onChange={handleChange} name="category" type="text" required placeholder="Category" style={fieldStyle} />
      <input value={expense.description} onChange={handleChange} name="description" type="text" placeholder="Description" style={fieldStyle} />
      <input value={expense.date} onChange={handleChange} name="date" type="date" required style={fieldStyle} />
      <button type="submit" style={{
        backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '0.6rem 1rem', borderRadius: '0.4rem', cursor: 'pointer'
      }}>
        Submit Expense
      </button>
    </form>
  )
}