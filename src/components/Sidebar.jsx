import { useNavigate } from 'react-router-dom'
import { Home, FileText, Activity, UploadCloud, Clock } from 'lucide-react'

export default function Sidebar(){
  const navigate = useNavigate()
  const items = [
    { label: 'Dashboard', path: '/', icon: <Home size={18}/> },
    { label: 'Reports', path: '/reports', icon: <FileText size={18}/> },
    { label: 'Vitals', path: '/vitals', icon: <Activity size={18}/> },
    { label: 'Upload Report', path: '/upload', icon: <UploadCloud size={18}/> },
    { label: 'Timeline', path: '/timeline', icon: <Clock size={18}/> },
  ]
  return (
    <aside className="w-64 bg-white/60 p-4 hidden lg:block min-h-screen shadow-inner">
      <h3 className="text-lg font-semibold text-blue-700 mb-4">Menu</h3>
      <ul className="space-y-2">
        {items.map(it=>(
          <li key={it.path} onClick={()=>navigate(it.path)} className="flex items-center gap-3 p-2 rounded hover:bg-blue-50 cursor-pointer">
            {it.icon}
            <span className="text-sm">{it.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
