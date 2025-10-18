import { useNavigate } from 'react-router-dom'

export default function Navbar({ user, onLogout }){
  const navigate = useNavigate()
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="flex items-center space-x-4">
        <div className="text-2xl font-bold cursor-pointer" onClick={()=> navigate(user ? '/' : '/login')}>HealthMate</div>
        <div className="hidden md:block text-sm opacity-90">Sehat ka Smart Dost</div>
      </div>

      <div>
        {!user ? (
          <>
            <button onClick={()=>navigate('/login')} className="bg-white text-blue-600 px-3 py-2 rounded-md mr-2">Login</button>
            <button onClick={()=>navigate('/signup')} className="bg-blue-800 px-3 py-2 rounded-md">Signup</button>
          </>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="text-sm hidden sm:block">{user.email}</div>
            <button onClick={onLogout} className="bg-red-500 px-3 py-2 rounded-md">Logout</button>
          </div>
        )}
      </div>
    </nav>
  )
}
