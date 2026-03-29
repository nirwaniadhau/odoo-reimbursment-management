import { useState } from 'react'

export default function ApprovalList({ items, onApprove, onReject }) {
  const [expandedId, setExpandedId] = useState(null)
  const [comments, setComments] = useState({})
  const [acted, setActed] = useState({})

  if (!items || items.length === 0) return <p>No pending approvals.</p>

  const handleApprove = (item) => {
    setActed((prev) => ({ ...prev, [item.id]: true }))
    setComments((prev) => ({ ...prev, [item.id]: prev[item.id] || '' }))
    onApprove(item.id, comments[item.id] || '')
  }

  const handleReject = (item) => {
    setActed((prev) => ({ ...prev, [item.id]: true }))
    setComments((prev) => ({ ...prev, [item.id]: prev[item.id] || '' }))
    onReject(item.id, comments[item.id] || '')
  }

  return (
    <div>
      <h2>Approval List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc' }}>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>ID</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Employee</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Amount</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Category</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Date</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #d1d5db', padding: '0.6rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const pending = item.status?.toLowerCase() === 'pending'
            const isActed = acted[item.id]
            return (
              <>
                <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: pending ? '#fffbeb' : 'white' }}>
                  <td style={{ padding: '0.6rem' }}>{item.id}</td>
                  <td style={{ padding: '0.6rem' }}>{item.employee}</td>
                  <td style={{ padding: '0.6rem' }}>${item.amount}</td>
                  <td style={{ padding: '0.6rem' }}>{item.category}</td>
                  <td style={{ padding: '0.6rem' }}>{item.date}</td>
                  <td style={{ padding: '0.6rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <button onClick={() => setExpandedId(expandedId === item.id ? null : item.id)} style={{ padding: '0.35rem 0.6rem', borderRadius: '0.3rem', border: '1px solid #c4c4c4', cursor: 'pointer' }}>View Details</button>
                    <button onClick={() => handleApprove(item)} disabled={!pending || isActed} style={{ backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '0.3rem', padding: '0.35rem 0.6rem', cursor: isActed ? 'not-allowed' : 'pointer' }}>Approve</button>
                    <button onClick={() => handleReject(item)} disabled={!pending || isActed} style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.3rem', padding: '0.35rem 0.6rem', cursor: isActed ? 'not-allowed' : 'pointer' }}>Reject</button>
                  </td>
                </tr>
                {expandedId === item.id && (
                  <tr style={{ backgroundColor: '#f9fafb' }}>
                    <td colSpan={6} style={{ padding: '0.8rem' }}>
                      <div style={{ marginBottom: '0.5rem' }}><strong>Description:</strong> {item.description}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem' }}>
                        <div><strong>Category:</strong> {item.category}</div>
                        <div><strong>Status:</strong> {item.status}</div>
                        <div><strong>Date:</strong> {item.date}</div>
                        <div><strong>Current Step:</strong> {item.currentStep || 'Manager'}</div>
                      </div>
                      <div style={{ marginTop: '0.7rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.2rem' }}>Comment (optional):</label>
                        <textarea value={comments[item.id] || ''} onChange={(e) => setComments((prev) => ({ ...prev, [item.id]: e.target.value }))} style={{ width: '100%', minHeight: '70px', padding: '0.5rem', borderRadius: '0.35rem', border: '1px solid #cbd5e1' }} />
                      </div>
                    </td>
                  </tr>
                )}
              </>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}