
import { useState } from "react"
import { api } from "../api"

export default function Admin() {
  const [form, setForm] = useState({
    flight_no: "",
    origin: "",
    destination: "",
    depart_at: "",
    arrive_at: "",
    price: 0,
    seats_total: 100
  })
  const [msg, setMsg] = useState("")

  function set(k, v){ setForm(prev => ({...prev, [k]: v})) }

  async function createFlight(e){
    e.preventDefault()
    setMsg("")
    try{
      const payload = { ...form, price: parseFloat(form.price), seats_total: parseInt(form.seats_total) }
      await api.post("/admin/flights", payload)
      setMsg("Flight created")
    } catch (e){
      setMsg(e?.response?.data?.detail || "Failed")
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Admin • Create Flight</h2>
      {msg && <p className="mb-3">{msg}</p>}
      <form onSubmit={createFlight} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border p-2 rounded" placeholder="Flight No" value={form.flight_no} onChange={e=>set('flight_no', e.target.value)} />
        <input className="border p-2 rounded" placeholder="Origin" value={form.origin} onChange={e=>set('origin', e.target.value)} />
        <input className="border p-2 rounded" placeholder="Destination" value={form.destination} onChange={e=>set('destination', e.target.value)} />
        <input type="datetime-local" className="border p-2 rounded" value={form.depart_at} onChange={e=>set('depart_at', e.target.value)} />
        <input type="datetime-local" className="border p-2 rounded" value={form.arrive_at} onChange={e=>set('arrive_at', e.target.value)} />
        <input type="number" className="border p-2 rounded" placeholder="Price" value={form.price} onChange={e=>set('price', e.target.value)} />
        <input type="number" className="border p-2 rounded" placeholder="Seats Total" value={form.seats_total} onChange={e=>set('seats_total', e.target.value)} />
        <button className="px-3 py-2 rounded bg-black text-white">Create</button>
      </form>
      <p className="text-sm text-gray-500 mt-3">Use admin account (admin@example.com / admin123) to access.</p>
    </div>
  )
}
