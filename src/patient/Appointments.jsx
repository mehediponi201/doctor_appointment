import React, { useEffect, useState } from "react";
import { getPatientAppointments, cancelAppointment } from "./PatientApi";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAppointments = async () => {
    setLoading(true);
    const data = await getPatientAppointments(statusFilter, 1);
    setAppointments(data.appointments || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAppointments();
  }, [statusFilter]);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    await cancelAppointment(id);
    fetchAppointments();
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">My Appointments</h1>

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="border p-2 rounded mb-4"
      >
        <option value="">All</option>
        <option value="PENDING">Pending</option>
        <option value="CANCELLED">Cancelled</option>
        <option value="COMPLETED">Completed</option>
      </select>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-4">
          {appointments.map((app) => (
            <div key={app._id} className="border p-4 rounded shadow">
              <h3 className="font-bold">{app.doctor.name}</h3>
              <p>Specialization: {app.doctor.specialization}</p>
              <p>Date: {new Date(app.date).toLocaleDateString()}</p>
              <p>Status: {app.status}</p>
              {app.status === "PENDING" && (
                <button
                  onClick={() => handleCancel(app._id)}
                  className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointments;
