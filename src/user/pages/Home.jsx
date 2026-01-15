import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Headers from "../components/Headers";
import { getEventAPI } from "../../services/allAPIs";

function HomePage() {
  const [eventDisplay, setEventDisplay] = useState([]);

  // fetch events on page load
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await getEventAPI();
      if (response.status === 200) {
        setEventDisplay(response.data);
      }
    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  
  const formatDate = (date) => {
    return new Date(date).toDateString();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Headers />

   
      <main className="max-w-5xl mx-auto px-6 py-10 grid gap-6">
        {eventDisplay.length === 0 ? (
          <p className="text-center text-gray-400">No events available</p>
        ) : (
          eventDisplay.map((event) => (
            <div
              key={event._id}
              className="bg-white text-black border border-gray-700 rounded-xl p-6 hover:bg-gray-100 hover:scale-[1.01] transition-transform duration-200"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-semibold">{event.title}</h2>
                  <p className="text-gray-600 mt-1">
                    {formatDate(event.date)}
                  </p>
                </div>
                <div>
                  <span className="px-3 py-1 border border-black rounded-full text-sm font-medium">
                    {event.startTime} - {event.endTime}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
