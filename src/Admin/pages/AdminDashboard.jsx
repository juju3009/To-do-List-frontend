import React, { useState, useEffect } from "react";
import { addEventAPI, deleteEventAPI, getEventAPI, updateEventAPI } from "../../services/allAPIs";

function AdminDashboard() {
  const [Token, setToken] = useState("");
  const [EventDetails, setEventDetails] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    createdBy: "",
  });
  const { title, description, date, startTime, endTime, createdBy } = EventDetails;

  const [events, setEvents] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) setToken(token.replace(/"/g, ""));
    fetchEvents();
  }, []);


  const fetchEvents = async () => {
    try {
      const response = await getEventAPI();
      if (response.status === 200) setEvents(response.data);
    } catch (err) {
      console.error("Error fetching events:", err.response?.data || err.message);
    }
  };

  const handleAddOrUpdateEvent = async () => {
    if (!title || !description || !date || !startTime || !endTime || !createdBy) {
      alert("Please fill all fields");
      return;
    }

    const reqHeader = {
      headers: {
        Authorization: `Bearer ${Token}`, 
      },
    };

    const reqBody = new FormData();
    for (let key in EventDetails) {
      reqBody.append(key, EventDetails[key]);
    }

    try {
      let response;
      if (editingIndex !== null) {
        
        const eventId = events[editingIndex]._id;
        response = await updateEventAPI(eventId, reqBody, reqHeader);
      } else {
        
        response = await addEventAPI(reqBody, reqHeader);
      }

      if (response.status === 200 || response.status === 201) {
        alert(editingIndex !== null ? "Event Updated Successfully" : "Event Added Successfully");
        setEventDetails({ title: "", description: "", date: "", startTime: "", endTime: "", createdBy: "" });
        setEditingIndex(null);
        fetchEvents();
      } else {
        alert(response.data?.message || "Operation failed");
      }
    } catch (err) {
      console.error("Add/Update Event Failed:", err.response?.data || err.message);
      alert("Operation failed. Check console for details.");
    }
  };

 
  const handleEdit = (index) => {
    setEventDetails(events[index]);
    setEditingIndex(index);
  };


  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      const reqHeader = {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      };
      const response = await deleteEventAPI(events[index]._id, reqHeader);
      if (response.status === 200) {
        alert("Event Deleted Successfully");
        fetchEvents();
      }
    } catch (err) {
      console.error("Delete Event Failed:", err.response?.data || err.message);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="bg-white shadow-md rounded p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingIndex !== null ? "Edit Event" : "Create New Event"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Title"
            className="input"
            value={title}
            onChange={(e) => setEventDetails({ ...EventDetails, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Created By"
            className="input"
            value={createdBy}
            onChange={(e) => setEventDetails({ ...EventDetails, createdBy: e.target.value })}
          />
          <input
            type="date"
            className="input"
            value={date}
            onChange={(e) => setEventDetails({ ...EventDetails, date: e.target.value })}
          />
          <input
            type="time"
            className="input"
            value={startTime}
            onChange={(e) => setEventDetails({ ...EventDetails, startTime: e.target.value })}
          />
          <input
            type="time"
            className="input"
            value={endTime}
            onChange={(e) => setEventDetails({ ...EventDetails, endTime: e.target.value })}
          />
          <textarea
            rows={3}
            placeholder="Description"
            className="input md:col-span-2"
            value={description}
            onChange={(e) => setEventDetails({ ...EventDetails, description: e.target.value })}
          />
          <button
            onClick={handleAddOrUpdateEvent}
            className="md:col-span-2 bg-black text-white py-2 rounded hover:bg-gray-800 transition"
          >
            {editingIndex !== null ? "Update Event" : "Add Event"}
          </button>
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-white shadow-md rounded p-6">
        <h2 className="text-xl font-semibold mb-4">Events</h2>
        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          <table className="w-full text-left border-collapse border border-gray-300">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-2 px-4">Title</th>
                <th>Date</th>
                <th>Time</th>
                <th>Created By</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, index) => (
                <tr key={index} className="border-b border-gray-300 hover:bg-gray-100">
                  <td className="py-2 px-4">{event.title}</td>
                  <td>{event.date}</td>
                  <td>
                    {event.startTime} - {event.endTime}
                  </td>
                  <td>{event.createdBy}</td>
                  <td className="py-2 px-4 text-right">
                    <button
                      onClick={() => handleEdit(index)}
                      className="mr-2 px-2 py-1 border rounded hover:bg-gray-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="px-2 py-1 border rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style>{`
        .input {
          border: 1px solid #ccc;
          padding: 0.5rem;
          border-radius: 0.25rem;
          outline: none;
        }
        .input:focus {
          border-color: #000;
        }
      `}</style>
    </div>
  );
}

export default AdminDashboard;
