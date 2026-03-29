import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Layout from '../components/Layout'
import ApprovalList from '../components/ApprovalList'
import ExpenseList from '../components/ExpenseList'

export default function ManagerDashboard() {
  const { currentUser, getApprovalsForUser, expenses, approveExpense } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'Manager') {
      navigate('/')
    }
  }, [currentUser, navigate])

  const pending = getApprovalsForUser(currentUser)

  return (
    <Layout userRole="Manager">
      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <h1>Manager Dashboard</h1>
        <p>Manage pending approvals and track team expenses.</p>
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
        marginBottom: '1rem',
      }}>
        <ApprovalList
          items={pending}
          onApprove={(id, comment) => approveExpense(id, 'Approved', comment)}
          onReject={(id, comment) => approveExpense(id, 'Rejected', comment)}
        />
      </div>

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #d1d5db',
        borderRadius: '0.6rem',
        padding: '1rem',
      }}>
        <h2>All team expenses</h2>
        <ExpenseList expenses={expenses} />
      </div>
    </Layout>
  )
}