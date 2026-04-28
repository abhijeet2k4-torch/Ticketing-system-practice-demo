import Home from "./assets/Home"
import { Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"
import Dashboard from "./components/Dashboard"
import TicketManager from './assets/pages/Ticketmanager'
import EmployeeManager from './assets/pages/employeemanager'
import ContentDashboard from './assets/pages/contentdashboard'

function App() {
  return (
    <AuthProvider>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="content"   element={<ContentDashboard />} />
          <Route path="tickets"   element={<TicketManager />} />
          <Route path="employees" element={<EmployeeManager />} />
        </Route>

      </Routes>
    </AuthProvider>
  )
}

export default App