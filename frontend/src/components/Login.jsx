
import { useState } from "react"
import { api } from "../api"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    setLoading(true); setError("")
    try {
      const form = new URLSearchParams()
      form.append("username", email)
      form.append("password", password)
      const res = await api.post("/auth/login", form, { headers: { "Content-Type": "application/x-www-form-urlencoded" } })
      localStorage.setItem("token", res.data.access_token)
      navigate("/search")
    } catch (err) {
      setError(err?.response?.data?.detail || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full border p-2 rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button disabled={loading} className="w-full bg-black text-white py-2 rounded">{loading? "Loading..." : "Login"}</button>
      </form>
      <p className="text-sm mt-3 text-gray-500">Admin seed user: admin@example.com / admin123</p>
    </div>
  )
}
