import React, { useEffect, useState } from "react";
import {
  addEventAPI,
  deleteEventAPI,
  getEventAPI,
  updateEventAPI,
} from "../../services/allAPIs";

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

  const { title, description, date, startTime, endTime, createdBy } =
    EventDetails;

  const [events, setEvents] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);

  /* ---------------- TOKEN + EVENTS ---------------- */
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      setToken(token.replace(/"/g, ""));
    }
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await getEventAPI();
      if (response.status === 200) {
        setEvents(response.data);
      }
    } catch (err) {
      console.error("Fetch Events Failed:", err);
    }
  };

  /* ---------------- ADD EVENT ---------------- */
  const handleAddEvent = async () => {
    if (!title || !description || !date || !startTime || !endTime || !createdBy) {
      alert("Please fill all fields");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${Token}`,
    };

    try {
      const response = await addEventAPI(EventDetails, reqHeader);

      if (response.status === 201 || response.status === 200) {
        alert("Event Added Successfully");
        setEventDetails({
          title: "",
          description: "",
          date: "",
          startTime: "",
          endTime: "",
          createdBy: "",
        });
        fetchEvents();
      }
    } catch (err) {
      console.error("Add Event Failed:", err);
      alert("Add Event Failed");
    }
  };

  /* ---------------- OPEN EDIT MODAL ---------------- */
  const openEditModal = (event) => {
    setSelectedEventId(event._id);
    setEventDetails({
      title: event.title,
      description: event.description,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      createdBy: event.createdBy,
    });
    setIsEditModalOpen(true);
  };

  /* ---------------- UPDATE EVENT ---------------- */
  const handleUpdateEvent = async () => {
    const reqHeader = {
      Authorization: `Bearer ${Token}`,
    };

    try {
      const response = await updateEventAPI(
        selectedEventId,
        EventDetails,
        reqHeader
      );

      if (response.status === 200) {
        alert("Event Updated Successfully");
        setIsEditModalOpen(false);
        setSelectedEventId(null);
        setEventDetails({
          title: "",
          description: "",
          date: "",
          startTime: "",
          endTime: "",
          createdBy: "",
        });
        fetchEvents();
      }
    } catch (err) {
      console.error("Update Failed:", err);
      alert("Update Failed");
    }
  };

  /* ---------------- DELETE EVENT ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    const reqHeader = {
      Authorization: `Bearer ${Token}`,
    };

    try {
      const response = await deleteEventAPI(id, reqHeader);
      if (response.status === 200) {
        alert("Event Deleted Successfully");
        fetchEvents();
      }
    } catch (err) {
      console.error("Delete Failed:", err);
      alert("Delete Failed");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* ADD EVENT FORM */}
      <div className="bg-white p-6 rounded shadow mb-10">
        <h2 className="text-xl font-semibold mb-4">Add Event</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            className="input"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, title: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Created By"
            value={createdBy}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, createdBy: e.target.value })
            }
          />
          <input
            type="date"
            className="input"
            value={date}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, date: e.target.value })
            }
          />
          <input
            type="time"
            className="input"
            value={startTime}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, startTime: e.target.value })
            }
          />
          <input
            type="time"
            className="input"
            value={endTime}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, endTime: e.target.value })
            }
          />
          <textarea
            rows={3}
            className="input md:col-span-2"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setEventDetails({ ...EventDetails, description: e.target.value })
            }
          />

          <button
            onClick={handleAddEvent}
            className="md:col-span-2 bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Add Event
          </button>
        </div>
      </div>

      {/* EVENTS TABLE */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Events</h2>

        {events.length === 0 ? (
          <p>No events found</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="border-b">
                <th>Title</th>
                <th>Date</th>
                <th>Time</th>
                <th>Created By</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id} className="border-b text-center">
                  <td>{event.title}</td>
                  <td>{event.date}</td>
                  <td>
                    {event.startTime} - {event.endTime}
                  </td>
                  <td>{event.createdBy}</td>
                  <td>
                    <button
                      onClick={() => openEditModal(event)}
                      className="mr-2 px-2 py-1 border rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(event._id)}
                      className="px-2 py-1 border rounded text-red-600"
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

      {/* UPDATE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Update Event</h2>

            <input
              className="input"
              value={title}
              onChange={(e) =>
                setEventDetails({ ...EventDetails, title: e.target.value })
              }
            />
            <textarea
              className="input mt-2"
              value={description}
              onChange={(e) =>
                setEventDetails({ ...EventDetails, description: e.target.value })
              }
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateEvent}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .input {
          border: 1px solid #ccc;
          padding: 8px;
          border-radius: 4px;
          width: 100%;
        }
      `}</style>
    </div>
  );
}

export default AdminDashboard;
