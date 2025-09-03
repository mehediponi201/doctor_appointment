import React, { useEffect, useState } from "react";
import { getDoctors } from "./PatientApi";
import DoctorCard from "./DoctorCard";
import Pagination from "./Pagination";
import { useOutletContext } from "react-router-dom";

const DoctorList = () => {
  const { onBook } = useOutletContext(); // for opening Appointment modal
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchDoctors = async () => {
    const data = await getDoctors(page, 6, search, specialization); // 6 per page
    setDoctors(data.doctors || []);
    setTotalPages(data.totalPages || 1);
  };

  useEffect(() => {
    fetchDoctors();
  }, [page, search, specialization]);

  return (
    <div>
      {/* Search + Specialization Filter */}
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Search by doctor name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1 mr-2"
        />
        <select
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Specializations</option>
          <option value="Cardiologist">Cardiologist</option>
          <option value="Dentist">Dentist</option>
          <option value="Neurologist">Neurologist</option>
          {/* You can dynamically fetch from /specializations API if needed */}
        </select>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {doctors.length === 0 ? (
          <p>No doctors found.</p>
        ) : (
          doctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} onBook={onBook} />
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6">
        <Pagination current={page} total={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
};

export default DoctorList;
