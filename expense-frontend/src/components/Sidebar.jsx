import { NavLink } from 'react-router-dom'

const linkStyle = {
  display: 'block',
  padding: '0.75rem 1rem',
  color: '#1f2937',
  textDecoration: 'none',
  borderRadius: '0.35rem',
  marginBottom: '0.25rem',
}

const activeStyle = {
  backgroundColor: '#e0e7ff',
  fontWeight: 700,
}

export default function Sidebar({ role = 'employee' }) {
  const menuItems = {
    employee: [
      { label: 'Dashboard', to: '/employee' },
      { label: 'Submit Expense', to: '/employee' },
      { label: 'My Expenses', to: '/employee' },
      { label: 'Logout', to: '/' },
    ],
    manager: [
      { label: 'Dashboard', to: '/manager' },
      { label: 'Approvals', to: '/manager' },
      { label: 'Logout', to: '/' },
    ],
    admin: [
      { label: 'Dashboard', to: '/admin' },
      { label: 'Users', to: '/admin' },
      { label: 'All Expenses', to: '/admin' },
      { label: 'Logout', to: '/' },
    ],
  }

  const items = menuItems[role.toLowerCase()] || menuItems.employee

  return (
    <aside style={{
      width: '220px',
      backgroundColor: '#f3f4f6',
      padding: '1rem',
      minHeight: 'calc(100vh - 56px)',
      borderRight: '1px solid #d1d5db',
    }}>
      <nav>
        {items.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}