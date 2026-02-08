import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Tasks from './pages/Tasks'
import Reports from './pages/Reports'
import Users from './pages/Users'
import Detail from './pages/Detail'

// Define your routes as an array of objects
const webRoutes = [
  { path: 'dashboard', element: <Dashboard /> },
  { path: 'detail', element: <Detail /> },
  { path: 'analytics', element: <Analytics /> },
  { path: 'tasks', element: <Tasks /> },
  { path: 'reports', element: <Reports /> },
  { path: 'users', element: <Users /> },
]

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
         
          {webRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}

         
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
