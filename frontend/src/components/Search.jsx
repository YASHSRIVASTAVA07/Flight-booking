import React from "react";

function Search() {
  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-2xl font-semibold mb-4">Search Flights</h2>
      <div className="bg-white shadow-md p-6 rounded-lg space-y-4">
        <input
          type="text"
          placeholder="From"
          className="border p-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="To"
          className="border p-2 rounded w-full"
        />
        <input
          type="date"
          className="border p-2 rounded w-full"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Search
        </button>
      </div>
    </div>
  );
}

export default Search;
