import { useState } from 'react'

export default function UploadReport(){
  const [file, setFile] = useState(null)
  const [type, setType] = useState('Blood Test')
  const [date, setDate] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    const arr = JSON.parse(localStorage.getItem('hm_timeline')||'[]')
    arr.push({ type:'report', reportName: file?.name || 'Report', date: date || new Date().toISOString(), summary: null })
    localStorage.setItem('hm_timeline', JSON.stringify(arr))
    setMsg('Uploaded locally (demo)')
    setFile(null); setDate(''); setType('Blood Test')
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Upload Report</h2>
      {msg && <div className="text-green-700 mb-3">{msg}</div>}
      <form onSubmit={submit} className="space-y-3 max-w-md">
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full p-2 border rounded" />
        <select value={type} onChange={e=>setType(e.target.value)} className="w-full p-2 border rounded">
          <option>Blood Test</option>
          <option>X-Ray</option>
          <option>Prescription</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>
      </form>
    </div>
  )
}
