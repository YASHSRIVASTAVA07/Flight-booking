import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { searchFlights } from "../api";

function Results() {
  const [flights, setFlights] = useState([]);
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  useEffect(() => {
    const fetchFlights = async () => {
      const data = await searchFlights(
        params.get("from"),
        params.get("to"),
        params.get("date")
      );
      setFlights(data);
    };
    fetchFlights();
  }, [search]);

  return (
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
              <Link
                to={`/flight/${f.id}`}
                className="text-blue-600 hover:underline"
              >
                View Details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Results;
