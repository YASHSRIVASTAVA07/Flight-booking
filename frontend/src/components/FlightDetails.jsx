
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../api"

export default function FlightDetails() {
  const { id } = useParams()
  const [f, setF] = useState(null)
  const [passengers, setPassengers] = useState(1)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    async function load(){
      const res = await api.get(`/flights/${id}`)
      setF(res.data)
    }
    load()
  }, [id])

  async function book(){
    try{
      await api.post("/bookings/", { flight_id: f.id, passengers })
      navigate("/bookings")
    } catch (e){
      setError(e?.response?.data?.detail || "Booking failed")
    }
  }

  if (!f) return <p>Loading...</p>

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-2">{f.flight_no}</h2>
      <p className="text-gray-600">{f.origin} -&gt; {f.destination}</p>
      <p className="text-gray-600">{new Date(f.depart_at).toLocaleString()} -&gt; {new Date(f.arrive_at).toLocaleString()}</p>
      <p className="mt-2 font-bold">₹{f.price}</p>
      <p className="text-sm text-gray-500">Seats left: {f.seats_available}</p>
      {error && <p className="text-red-600 mt-2">{error}</p>}
      <div className="flex items-center gap-2 mt-3">
        <input type="number" min="1" className="border p-2 rounded w-24" value={passengers} onChange={e=>setPassengers(parseInt(e.target.value || 1))} />
        <button onClick={book} className="px-3 py-2 rounded bg-black text-white">Book</button>
      </div>
    </div>
  )
}
