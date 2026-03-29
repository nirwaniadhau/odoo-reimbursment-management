import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function useApp() {
  return useContext(AppContext)
}

export function AppProvider({ children }) {
  const [company, setCompany] = useState({
    name: 'AutoCompany',
    country: 'US',
    currency: 'USD',
  })

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@company.com',
      role: 'Admin',
      managerId: null,
      isManagerApprover: false,
      assignedEmployees: [],
    },
  ])

  const [currentUser, setCurrentUser] = useState(null)

  const [expenses, setExpenses] = useState([])

  const [approvalFlow, setApprovalFlow] = useState(['Manager', 'Finance', 'Director'])

  const [approvalRules, setApprovalRules] = useState({
    type: 'hybrid',
    percent: 60,
    specialApprover: 'CFO',
  })

  const login = ({ email, role = 'Employee', country = 'US' }) => {
    let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user) {
      const newId = Date.now()
      user = {
        id: newId,
        name: email.split('@')[0],
        email,
        role: role === 'admin' ? 'Admin' : role === 'manager' ? 'Manager' : 'Employee',
        managerId: null,
        isManagerApprover: role === 'manager',
        assignedEmployees: [],
      }
      setUsers((prev) => [...prev, user])
    }

    // first user auto-creates company and admin user
    if (!company.name) {
      setCompany({ name: 'AutoCompany', country: country.toUpperCase(), currency: 'USD' })
    }

    setCurrentUser(user)
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const createUser = ({ name, email, role, managerId = null, isManagerApprover = false }) => {
    const nextId = Date.now()
    const user = {
      id: nextId,
      name,
      email,
      role,
      managerId,
      isManagerApprover,
      assignedEmployees: [],
    }
    setUsers((prev) => [...prev, user])
    return user
  }

  const assignRole = (userId, role) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? { ...user, role, isManagerApprover: role === 'Manager' ? user.isManagerApprover : false }
          : user,
      ),
    )
    if (currentUser?.id === userId) {
      setCurrentUser({ ...currentUser, role })
    }
  }

  const setManagerForEmployee = (employeeId, managerId) => {
    setUsers((prev) => prev.map((u) => (u.id === employeeId ? { ...u, managerId } : u)))
  }

  const submitExpense = ({ amount, currency, category, description, date }) => {
    if (!currentUser) return
    const expenseId = Date.now()
    const newExpense = {
      id: expenseId,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      amount: Number(amount),
      currency: currency || company.currency,
      category,
      description,
      date,
      status: 'Pending',
      steps: [...approvalFlow],
      currentStep: 0,
      comments: [],
      approvals: [],
      isManagerApprover: currentUser.isManagerApprover,
      country: company.country,
    }
    setExpenses((prev) => [...prev, newExpense])
  }

  const calculateCondition = (expense) => {
    const total = expense.approvals.length
    const approved = expense.approvals.filter((a) => a.decision === 'Approved').length
    const percentSuccess = total > 0 ? (approved / total) * 100 : 0

    if (approvalRules.specialApprover && expense.approvals.some((a) => a.approverRole === approvalRules.specialApprover && a.decision === 'Approved')) {
      return true
    }

    if (approvalRules.type === 'percent' || approvalRules.type === 'hybrid') {
      if (percentSuccess >= approvalRules.percent) return true
    }

    return false
  }

  const approveExpense = (expenseId, decision, comment) => {
    setExpenses((prev) =>
      prev.map((expense) => {
        if (expense.id !== expenseId || expense.status !== 'Pending') return expense

        const step = expense.steps[expense.currentStep]
        const approvalItem = {
          approverId: currentUser?.id,
          approverName: currentUser?.name,
          approverRole: currentUser?.role,
          step,
          decision,
          comment,
          date: new Date().toISOString(),
        }
        const updated = {
          ...expense,
          approvals: [...expense.approvals, approvalItem],
        }

        if (decision === 'Rejected') {
          return { ...updated, status: 'Rejected' }
        }

        const nextStep = expense.currentStep + 1
        const completed = nextStep >= expense.steps.length

        // special approver rule
        if (approvalRules.specialApprover && currentUser?.role === approvalRules.specialApprover && decision === 'Approved') {
          return { ...updated, status: 'Approved' }
        }

        if (completed) {
          const conditional = calculateCondition(updated)
          const finalStatus = conditional ? 'Approved' : 'Pending'
          return { ...updated, currentStep: nextStep, status: finalStatus }
        }

        return { ...updated, currentStep: nextStep }
      }),
    )
  }

  const getApprovalsForUser = (user) => {
    if (!user) return []

    if (user.role === 'Admin') {
      return expenses.filter((e) => e.status === 'Pending')
    }

    if (user.role === 'Manager') {
      const reports = users.filter((u) => u.managerId === user.id).map((r) => r.id)
      return expenses.filter((e) => {
        const isStepManager = e.steps[e.currentStep] === 'Manager'
        const fromReport = reports.includes(e.employeeId)
        const isApprover = user.isManagerApprover && fromReport
        return e.status === 'Pending' && isStepManager && isApprover
      })
    }

    return []
  }

  const getEmployeeExpenses = (user) => {
    if (!user) return []
    return expenses.filter((e) => e.employeeId === user.id)
  }

  const value = {
    company,
    users,
    currentUser,
    approvalFlow,
    approvalRules,
    expenses,
    login,
    logout,
    createUser,
    assignRole,
    setManagerForEmployee,
    submitExpense,
    approveExpense,
    getApprovalsForUser,
    getEmployeeExpenses,
    setApprovalFlow,
    setApprovalRules,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
