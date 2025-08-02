import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Route, Routes } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase/config'
import { setUser, clearUser } from './redux/slices/authSlice'

// Layouts
import DashboardLayout from './layouts/DashboardLayout'
import AuthLayout from './layouts/AuthLayout'

// Pages
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Places from './pages/Places'
import Categories from './pages/Categories'
import AddPlace from './pages/AddPlace'
import EditPlace from './pages/EditPlace'
import AddCategory from './pages/AddCategory'
import EditCategory from './pages/EditCategory'
import PendingApprovals from './pages/PendingApprovals'
import NotFound from './pages/NotFound'

// Protected Route
import ProtectedRoute from './components/ProtectedRoute'
import Insights from './pages/Insight'
import Addinsights from './pages/Addinsights'
import Editinsights from './pages/Editinsights'

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
          })
        )
      } else {
        dispatch(clearUser())
      }
    })

    return () => unsubscribe()
  }, [dispatch])

  return (
    <Routes>
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Dashboard Routes */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/places" element={<Places />} />
        <Route path="/places/add" element={<AddPlace />} />
        <Route path="/places/edit/:id" element={<EditPlace />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/add" element={<AddCategory />} />
        <Route path="/categories/edit/:id" element={<EditCategory />} />
        <Route path="/pending-approvals" element={<PendingApprovals />} />
        <Route path='/insights' element={<Insights />} />
        <Route path='/insights/add' element={<Addinsights />} />
        <Route path='/insights/edit/:id' element={<Editinsights />} />
      </Route>

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
