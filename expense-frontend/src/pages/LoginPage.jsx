import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('employee')
  const navigate = useNavigate()
  const { login } = useApp()

  const handleLogin = (e) => {
    e.preventDefault()

    login({ email, role })

    if (role === 'employee') navigate('/employee')
    else if (role === 'manager') navigate('/manager')
    else if (role === 'admin') navigate('/admin')
  }

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#eef2ff',
      color: '#1f2937',
    }}>
      <div style={{
        width: '360px',
        backgroundColor: 'white',
        borderRadius: '0.8rem',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.1)',
      }}>
        <h1 style={{ marginBottom: '1rem', textAlign: 'center' }}>Expense Management System</h1>
        <form onSubmit={handleLogin} style={{ display: 'grid', gap: '0.8rem' }}>
          <div>
            <label style={{ fontWeight: 600 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', marginTop: '0.3rem', padding: '0.5rem', borderRadius: '0.35rem', border: '1px solid #cbd5e1' }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 600 }}>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: '100%', marginTop: '0.3rem', padding: '0.5rem', borderRadius: '0.35rem', border: '1px solid #cbd5e1' }}
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: '#4f46e5',
              color: 'white',
              border: 'none',
              borderRadius: '0.4rem',
              padding: '0.7rem',
              cursor: 'pointer',
            }}
          >
            Login
          </button>
        </form>
      </div>
    </main>
  )
}