import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { subscribeToAuthChanges, getUserProfile } from './firebase/auth'
import HomePage from './components/HomePage'
import Admin from './components/Admin'
import AdminLogin from './components/AdminLogin'
import './index.css'

function App() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        // Fetch extended profile info from Firestore
        const { profile: userProfile } = await getUserProfile(firebaseUser.uid)
        setProfile(userProfile)
      } else {
        setUser(null)
        setProfile(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-orange"></div>
    </div>
  )

  const isAdmin = profile?.role === 'admin'

  return (
    <Routes>
      <Route path="/" element={<HomePage user={user} profile={profile} />} />
      <Route
        path="/admin"
        element={
          isAdmin ? (
            <Admin user={user} profile={profile} />
          ) : (
            <AdminLogin onLogin={() => { }} />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
