import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

const API_BASE = "https://appointment-manager-node.onrender.com/api/v1";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch doctor appointments
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${API_BASE}/appointments/doctor?page=${page}&status=${status}&date=${date}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAppointments(res.data.appointments || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [status, date, page]);

  // Update appointment status
  const updateStatus = async (id, newStatus) => {
    const confirm = window.confirm(
      `Are you sure you want to mark this as ${newStatus}?`
    );
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `${API_BASE}/appointments/update-status`,
        { status: newStatus, appointment_id: id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchAppointments(); // refresh UI
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="flex min-h-screen max-w-7xl mx-auto bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg border-r p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-10 text-blue-600 tracking-wide">
          Doctor Panel
        </h2>
        <nav className="flex flex-col gap-3 text-lg font-medium">
          <button
            onClick={() => {
              setStatus("");
              setDate("");
              setPage(1);
            }}
            className="px-4 py-2 rounded-lg text-left hover:bg-blue-100"
          >
            📋 All Appointments
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Topbar */}
        <header className="bg-white shadow-sm p-4 rounded-lg mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Doctor Dashboard
          </h1>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="border p-2 rounded"
          >
            <option value="">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="COMPLETE">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
            className="border p-2 rounded"
          />
        </div>

        {/* Appointment List */}
        <div className="bg-white rounded-lg shadow-md p-4">
          {loading ? (
            <p>Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <p className="text-gray-600">No appointments found.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Patient</th>
                  <th className="border p-2">Date</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt) => (
                  <tr key={appt._id}>
                    <td className="border p-2">{appt.patient?.name}</td>
                    <td className="border p-2">
                      {dayjs(appt.date).format("YYYY-MM-DD")}
                    </td>
                    <td className="border p-2">{appt.status}</td>
                    <td className="border p-2 space-x-2">
                      {appt.status === "PENDING" && (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(appt._id, "COMPLETE")
                            }
                            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                          >
                            Mark Complete
                          </button>
                          <button
                            onClick={() =>
                              updateStatus(appt._id, "CANCELLED")
                            }
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`px-3 py-1 border rounded ${
                num === page
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;
