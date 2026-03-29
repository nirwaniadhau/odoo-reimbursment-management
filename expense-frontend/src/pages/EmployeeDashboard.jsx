import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Layout from '../components/Layout'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'

export default function EmployeeDashboard() {
  const { currentUser, getEmployeeExpenses, submitExpense } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'Employee') {
      navigate('/')
    }
  }, [currentUser, navigate])

  const expenses = getEmployeeExpenses(currentUser)

  return (
    <Layout userRole="Employee">
      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
        marginBottom: '1rem',
      }}>
        <h1>Employee Dashboard</h1>
        <p>Submit expenses and monitor status</p>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <ExpenseForm onSubmit={submitExpense} />
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
      }}>
        <h2>My Expense History</h2>
        <ExpenseList expenses={expenses} />
      </div>
    </Layout>
  )
}