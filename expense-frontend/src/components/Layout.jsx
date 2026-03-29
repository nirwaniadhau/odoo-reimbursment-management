import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function Layout({ userRole = 'Employee', children }) {
  return (
    <div style={{ backgroundColor: '#eef2ff', minHeight: '100vh', color: '#1f2937' }}>
      <Navbar userRole={userRole} />
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <Sidebar role={userRole} />
        <main style={{ flex: 1, padding: '1.5rem' }}>
          {children}
        </main>
      </div>
    </div>
  )
}