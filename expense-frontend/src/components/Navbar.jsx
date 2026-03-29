import React from 'react'

export default function Navbar({ userRole = 'Employee' }) {
  return (
    <header style={{
      backgroundColor: '#4f46e5',
      color: 'white',
      padding: '0.8rem 1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 20,
    }}>
      <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>Expense Manager</div>
      <div style={{ fontSize: '0.95rem' }}>Role: {userRole}</div>
    </header>
  )
}