import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Layout from '../components/Layout'
import ExpenseList from '../components/ExpenseList'

export default function AdminDashboard() {
  const {
    currentUser,
    users,
    expenses,
    createUser,
    assignRole,
    setManagerForEmployee,
    approvalFlow,
    setApprovalFlow,
    approvalRules,
    setApprovalRules,
  } = useApp()

  const [form, setForm] = useState({ name: '', email: '', role: 'Employee', managerId: null, isManagerApprover: false })
  const [newStep, setNewStep] = useState('')
  const [newManagerRule, setNewManagerRule] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'Admin') {
      navigate('/')
    }
  }, [currentUser, navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    createUser({
      name: form.name,
      email: form.email,
      role: form.role,
      managerId: form.managerId ? Number(form.managerId) : null,
      isManagerApprover: form.role === 'Manager' && form.isManagerApprover,
    })
    setForm({ name: '', email: '', role: 'Employee', managerId: null, isManagerApprover: false })
  }

  const addFlowStep = () => {
    if (!newStep.trim()) return
    setApprovalFlow([...approvalFlow, newStep.trim()])
    setNewStep('')
  }

  const deleteFlowStep = (stepText) => {
    setApprovalFlow(approvalFlow.filter((s) => s !== stepText))
  }

  const updateCheck = () => {
    const parsed = parseFloat(newManagerRule)
    if (!Number.isNaN(parsed) && parsed > 0 && parsed <= 100) {
      setApprovalRules({ ...approvalRules, percent: parsed })
      setNewManagerRule('')
    }
  }

  return (
    <Layout userRole="Admin">
      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <h1>Admin Dashboard</h1>
        <p>Manage users, approval rules and the full expense system.</p>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <h2>Create User</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.7rem' }}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required style={{ padding: '0.5rem', borderRadius: '0.3rem', border: '1px solid #cbd5e1' }} />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required style={{ padding: '0.5rem', borderRadius: '0.3rem', border: '1px solid #cbd5e1' }} />
          <select name="role" value={form.role} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '0.3rem', border: '1px solid #cbd5e1' }}>
            <option>Employee</option>
            <option>Manager</option>
            <option>Admin</option>
          </select>
          {form.role === 'Employee' && (
            <select name="managerId" value={form.managerId || ''} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '0.3rem', border: '1px solid #cbd5e1' }}>
              <option value="">No manager</option>
              {users.filter((u) => u.role === 'Manager').map((manager) => (
                <option key={manager.id} value={manager.id}>{manager.name}</option>
              ))}
            </select>
          )}
          {form.role === 'Manager' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <input type="checkbox" name="isManagerApprover" checked={form.isManagerApprover} onChange={handleChange} /> Manager Approver
            </label>
          )}
          <button type="submit" style={{ backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '0.65rem', borderRadius: '0.4rem', cursor: 'pointer' }}>Add User</button>
        </form>

        <h3 style={{ marginTop: '1rem' }}>Existing Users</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Name</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Email</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Role</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Manager</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ padding: '0.6rem', borderBottom: '1px solid #e5e7eb' }}>{user.name}</td>
                <td style={{ padding: '0.6rem', borderBottom: '1px solid #e5e7eb' }}>{user.email}</td>
                <td style={{ padding: '0.6rem', borderBottom: '1px solid #e5e7eb' }}>{user.role}</td>
                <td style={{ padding: '0.6rem', borderBottom: '1px solid #e5e7eb' }}>{users.find((u) => u.id === user.managerId)?.name || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <h2>Approval Flow Setup</h2>
        <p>Step order determines sequence for expenses.</p>
        <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.8rem', alignItems: 'center' }}>
          <input value={newStep} onChange={(e) => setNewStep(e.target.value)} placeholder="New step name" style={{ padding: '0.5rem', borderRadius: '0.35rem', border: '1px solid #cbd5e1', flex: 1 }} />
          <button onClick={addFlowStep} type="button" style={{ backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '0.55rem 0.9rem', borderRadius: '0.4rem', cursor: 'pointer' }}>Add Step</button>
        </div>
        <ol>
          {approvalFlow.map((step) => (
            <li key={step} style={{ marginBottom: '0.4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>{step}</span>
              <button onClick={() => deleteFlowStep(step)} type="button" style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '0.2rem 0.5rem', borderRadius: '0.3rem', cursor: 'pointer' }}>Remove</button>
            </li>
          ))}
        </ol>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <h2>Approval Rules</h2>
        <p>Percent rule: {approvalRules.percent}%</p>
        <p>Special approver auto-approve: {approvalRules.specialApprover}</p>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <input value={newManagerRule} onChange={(e) => setNewManagerRule(e.target.value)} placeholder="New percent (e.g. 60)" style={{ padding: '0.5rem', borderRadius: '0.35rem', border: '1px solid #cbd5e1' }} />
          <button type="button" onClick={updateCheck} style={{ backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '0.45rem 0.75rem', borderRadius: '0.4rem', cursor: 'pointer' }}>Set Percent</button>
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
      }}>
        <h2>All Expenses</h2>
        <ExpenseList expenses={expenses} />
      </div>
    </Layout>
  )
}