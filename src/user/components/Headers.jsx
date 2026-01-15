import React from "react";
import { useNavigate } from "react-router-dom";

function Headers() {
  const navigate = useNavigate()
  return (
    <header className="px-6 py-6 border-b border-gray-700 flex items-center justify-between">
    
      <div>
        <h1 className="text-3xl font-bold">Upcoming Events</h1>
        <p className="text-gray-400 mt-1 text-sm">
          Discover events with date and time
        </p>
      </div>

      
      <div className="flex gap-4">
        <button onClick={() => navigate("/login")} className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-700 transition">
          Login
        </button>
        <button onClick={() => navigate("/register")} className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition">
          Register
        </button>
      </div>
    </header>
  );
}

export default Headers;
