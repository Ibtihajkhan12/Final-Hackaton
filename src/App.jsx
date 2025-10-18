import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import Vitals from './pages/Vitals'
import UploadReport from './pages/UploadReport'
import Timeline from './pages/Timeline'
import AIExplain from './pages/AIExplain'

export default function App(){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const u = localStorage.getItem('hm_user')
    if(u) setUser(JSON.parse(u))
  },[])

  const handleLogin = (email) => {
    const obj = { email }
    localStorage.setItem('hm_user', JSON.stringify(obj))
    setUser(obj)
  }

  const handleLogout = ()=>{
    localStorage.removeItem('hm_user')
    setUser(null)
  }

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="flex">
        {user && <Sidebar />}
        <main className="flex-1 p-6">
          <Routes>
            {!user && <Route path="/login" element={<Login onLogin={handleLogin} />} />}
            {!user && <Route path="/signup" element={<Signup onSignup={handleLogin} />} />}
            {user && <Route path="/" element={<Dashboard />} />}
            {user && <Route path="/reports" element={<Reports />} />}
            {user && <Route path="/vitals" element={<Vitals />} />}
            {user && <Route path="/upload" element={<UploadReport />} />}
            {user && <Route path="/timeline" element={<Timeline />} />}
            {user && <Route path="/ai" element={<AIExplain />} />}
            <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
