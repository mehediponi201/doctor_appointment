import React from "react";

const DoctorCard = ({ doctor, onBook }) => {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition flex flex-col items-center">
      <img
        src={doctor.photo_url || "/default-doctor.png"}
        alt={doctor.name}
        className="w-24 h-24 rounded-full mb-2"
      />
      <h3 className="text-lg font-bold text-center">{doctor.name}</h3>
      <p className="text-gray-500 text-center">{doctor.specialization}</p>
      <button
        onClick={() => onBook(doctor)}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-full"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorCard;
