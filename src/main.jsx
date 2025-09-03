import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./component/Home";
import Main from "./component/Main";
import Login from "./login/Login";
import { AuthProvider } from "./AuthProvider/AuthProvider";
import Register from "./register/Register";
import DoctorList from "./patient/DoctorList";
import Dashboard from "./patient/Dashboard";
import Appointments from "./patient/Appointments";
import DoctorDashboard from "./Doctor/DoctorDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },

  // 🟦 Patient Dashboard Routes
  {
    path: "/patient/dashboard",
    element: <Dashboard />, // Sidebar + Topbar layout
    children: [
      {
        index: true, // /patient/dashboard এ ঢুকলেই DoctorList দেখাবে
        element: <DoctorList />,
      },
      {
        path: "appointments", // /patient/dashboard/appointments
        element: <Appointments />,
      },
    ],
  },

  // 🟥 Doctor Dashboard Route
  {
    path: "/doctor/dashboard",
    element: <DoctorDashboard></DoctorDashboard>, // পুরো Doctor Dashboard এখানে লোড হবে
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="max-w-7xl mx-auto">
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  </StrictMode>
);
