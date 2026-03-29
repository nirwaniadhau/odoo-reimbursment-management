export const cardStyle = {
  backgroundColor: 'white',
  border: '1px solid #d1d5db',
  borderRadius: '0.6rem',
  padding: '1rem',
  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
  marginBottom: '1rem',
}

export const fieldStyle = {
  width: '100%',
  padding: '0.5rem',
  borderRadius: '0.35rem',
  border: '1px solid #cbd5e1',
  marginBottom: '0.5rem',
}

export const buttonPrimary = {
  backgroundColor: '#4f46e5',
  color: 'white',
  border: 'none',
  padding: '0.6rem 1rem',
  borderRadius: '0.4rem',
  cursor: 'pointer',
}

export const buttonSuccess = {
  backgroundColor: '#16a34a',
  color: 'white',
  border: 'none',
  padding: '0.35rem 0.8rem',
  borderRadius: '0.35rem',
  cursor: 'pointer',
}

export const buttonDanger = {
  backgroundColor: '#dc2626',
  color: 'white',
  border: 'none',
  padding: '0.35rem 0.8rem',
  borderRadius: '0.35rem',
  cursor: 'pointer',
}

export const badgeStyle = (status) => {
  const map = {
    pending: { backgroundColor: '#f59e0b', color: '#1f2937' },
    approved: { backgroundColor: '#16a34a', color: 'white' },
    rejected: { backgroundColor: '#dc2626', color: 'white' },
  }
  return {
    display: 'inline-block',
    padding: '0.2rem 0.5rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: 700,
    ...map[status?.toLowerCase()] || { backgroundColor: '#6b7280', color: 'white' },
  }
}
