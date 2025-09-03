import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import DoctorList from "./DoctorList";
import AppointmentModal from "./AppointmentModal";

const Dashboard = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <div className="flex min-h-screen max-w-7xl mx-auto bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg border-r p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-10 text-blue-600 tracking-wide">
          Patient Panel
        </h2>
        <nav className="flex flex-col gap-3 text-lg font-medium">
          <NavLink
            to="/patient/dashboard"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            👨‍⚕️ Doctor List
          </NavLink>
          <NavLink
            to="/patient/dashboard/appointments"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            📅 My Appointments
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Topbar */}
        <header className="bg-white shadow-sm p-4 rounded-lg mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Patient Dashboard
          </h1>
        </header>

        {/* Content */}
        <section>
          {/* Default route: Doctor List */}
          <Outlet context={{ onBook: setSelectedDoctor }} />

          {/* Appointment Modal */}
          {selectedDoctor && (
            <AppointmentModal
              doctor={selectedDoctor}
              onClose={() => setSelectedDoctor(null)}
              onBooked={() => setSelectedDoctor(null)}
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
