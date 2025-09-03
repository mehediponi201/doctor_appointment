import React, { useState } from "react";
import { bookAppointment } from "./PatientApi";

const AppointmentModal = ({ doctor, onClose, onBooked }) => {
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!date) return alert("Please select a date");
    setLoading(true);
    await bookAppointment(doctor._id, date);
    setLoading(false);
    onBooked();
    onClose();
    alert("Appointment booked successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h3 className="text-xl font-bold mb-4">Book Appointment with {doctor.name}</h3>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />
        <div className="flex justify-end">
          <button onClick={onClose} className="mr-2 px-4 py-2 rounded border">Cancel</button>
          <button
            onClick={handleBook}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {loading ? "Booking..." : "Book"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;
