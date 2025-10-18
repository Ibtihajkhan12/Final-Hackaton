import { useEffect, useState } from 'react'

export default function Timeline(){
  const [items, setItems] = useState([])
  useEffect(()=>{
    const arr = JSON.parse(localStorage.getItem('hm_timeline')||'[]')
    arr.sort((a,b)=> new Date(b.date) - new Date(a.date))
    setItems(arr)
  },[])
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Timeline</h2>
      {items.length===0 && <p className="text-sm text-gray-600">No items yet.</p>}
      {items.map((it,idx)=>(
        <div key={idx} className="bg-white p-3 rounded mb-2 shadow">
          <div className="text-sm text-gray-500">{new Date(it.date).toLocaleString()}</div>
          {it.type==='vitals' ? (
            <div>Vitals — BP: {it.bp} | Sugar: {it.sugar} | Weight: {it.weight}</div>
          ) : (
            <div>Report — {it.reportName}</div>
          )}
        </div>
      ))}
    </div>
  )
}
