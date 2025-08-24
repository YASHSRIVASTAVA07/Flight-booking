import React, { useState } from "react";

function App() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [showResults, setShowResults] = useState(false);

  const flights = [
    { id: 1, from: "Mumbai", to: "Delhi", date: "2025-08-25", price: 5000 },
    { id: 2, from: "Delhi", to: "Bangalore", date: "2025-08-26", price: 4500 },
  ];

  const handleSearch = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">FlightBooking</h1>
        <div className="space-x-4">
          <button>Home</button>
          <button>My Bookings</button>
          <button>Admin</button>
          <button>Login</button>
          <button>Register</button>
        </div>
      </nav>

      {/* Search Form */}
      {!showResults && (
        <div className="flex flex-col items-center mt-10">
          <h2 className="text-2xl font-semibold mb-4">Search Flights</h2>
          <div className="bg-white shadow-md p-6 rounded-lg space-y-4">
            <input
              type="text"
              placeholder="From"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="To"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Search
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {showResults && (
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Available Flights</h2>
          {flights.length === 0 ? (
            <p>No flights found</p>
          ) : (
            <ul className="space-y-4">
              {flights.map((f) => (
                <li key={f.id} className="bg-white shadow p-4 rounded">
                  <p>
                    {f.from} → {f.to} | {f.date} | ₹{f.price}
                  </p>
                  <button className="text-blue-600 hover:underline mt-2">
                    Book Now
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
