const BASE_URL = "https://appointment-manager-node.onrender.com/api/v1";

// 🔹 Fetch Doctor Appointments
export const getAppointments = async (
  page = 1,
  limit = 6,
  status = "",
  date = ""
) => {
  try {
    let url = `${BASE_URL}/appointments/doctor?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    if (date) url += `&date=${date}`;

    const res = await fetch(url, {
      method: "GET",
      credentials: "include", // cookie/session auth হলে
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error("Failed to fetch appointments");

    return await res.json();
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return { appointments: [], totalPages: 1 };
  }
};

// 🔹 Update Appointment Status
export const updateAppointmentStatus = async (appointment_id, status) => {
  try {
    const res = await fetch(`${BASE_URL}/appointments/update-status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // cookie/session auth হলে
      body: JSON.stringify({ appointment_id, status }),
    });

    if (!res.ok) throw new Error("Failed to update status");

    return await res.json();
  } catch (error) {
    console.error("Error updating status:", error);
    return { success: false };
  }
};
