import ProgressIndicator from './ProgressIndicator'
import { badgeStyle } from './theme'

export default function ExpenseList({ expenses }) {
  if (!expenses || expenses.length === 0) return <p>No expenses to show.</p>

  return (
    <div>
      <h2>Expense List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc' }}>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>ID</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Amount</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Category</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Current Step</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Workflow</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((item) => {
            const currentStepLabel = typeof item.currentStep === 'number' ? item.steps?.[item.currentStep] : item.currentStep
            const workflowSteps = item.steps || ['Manager', 'Finance', 'Director']
            return (
              <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.6rem' }}>{item.id}</td>
                <td style={{ padding: '0.6rem' }}>${item.amount}</td>
                <td style={{ padding: '0.6rem' }}>{item.category}</td>
                <td style={{ padding: '0.6rem' }}>{currentStepLabel || 'Manager'}</td>
                <td style={{ padding: '0.6rem' }}><ProgressIndicator steps={workflowSteps} currentStep={currentStepLabel || 'Manager'} /></td>
                <td style={{ padding: '0.6rem' }}><span style={badgeStyle(item.status)}>{item.status}</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}