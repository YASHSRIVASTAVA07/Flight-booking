
import { useEffect, useState } from "react"
import { api } from "../api"

export default function MyBookings() {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load(){
      const res = await api.get("/bookings/me")
      setItems(res.data)
    }
    load()
  }, [])

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">My Bookings</h2>
      <div className="space-y-3">
        {items.map(b => (
          <div key={b.id} className="bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">PNR: {b.pnr}</div>
                <div className="text-sm text-gray-600">{b.flight.origin} -&gt; {b.flight.destination} • {new Date(b.flight.depart_at).toLocaleString()}</div>
              </div>
              <a className="px-3 py-1 rounded border" href={`http://127.0.0.1:8000/bookings/${b.id}/ticket`} target="_blank" rel="noreferrer">View Ticket</a>
            </div>
          </div>
        ))}
        {items.length===0 && <p className="text-gray-500">No bookings yet.</p>}
      </div>
    </div>
  )
}
