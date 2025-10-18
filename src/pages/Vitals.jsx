import { useState } from 'react'

export default function Vitals(){
  const [bp, setBp] = useState('')
  const [sugar, setSugar] = useState('')
  const [weight, setWeight] = useState('')
  const [msg, setMsg] = useState('')

  const save = (e)=>{
    e.preventDefault()
    const arr = JSON.parse(localStorage.getItem('hm_timeline')||'[]')
    arr.push({ type:'vitals', bp, sugar, weight, date: new Date().toISOString() })
    localStorage.setItem('hm_timeline', JSON.stringify(arr))
    setMsg('Saved locally')
    setBp(''); setSugar(''); setWeight('')
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add Vitals</h2>
      {msg && <div className="text-green-700 mb-3">{msg}</div>}
      <form onSubmit={save} className="space-y-3 max-w-md">
        <input value={bp} onChange={e=>setBp(e.target.value)} placeholder="BP e.g. 120/80" className="w-full p-2 border rounded" />
        <input value={sugar} onChange={e=>setSugar(e.target.value)} placeholder="Sugar" className="w-full p-2 border rounded" />
        <input value={weight} onChange={e=>setWeight(e.target.value)} placeholder="Weight (kg)" className="w-full p-2 border rounded" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  )
}
