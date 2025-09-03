import axios from "axios";

const BASE_URL = "https://appointment-manager-node.onrender.com/api/v1";

/**
 * Get all doctors with optional search by name or specialization
 * @param {number} page - Current page number
 * @param {number} limit - Number of items per page
 * @param {string} search - Doctor name to search
 * @param {string} specialization - Doctor specialization
 * @returns {Promise<Object>} - Returns doctors array and totalPages
 */
export const getDoctors = async (page = 1, limit = 6, search = "", specialization = "") => {
  const params = { page, limit };
  if (search) params.search = search.trim(); // Send only if not empty
  if (specialization) params.specialization = specialization;

  const res = await axios.get(`${BASE_URL}/doctors`, { params });
  return res.data;
};

/**
 * Book an appointment with a doctor
 * @param {string} doctorId - Doctor ID
 * @param {string} date - Appointment date in YYYY-MM-DD format
 */
export const bookAppointment = async (doctorId, date) => {
  if (!doctorId || !date) throw new Error("Doctor ID and date are required");
  const res = await axios.post(`${BASE_URL}/appointments`, { doctorId, date });
  return res.data;
};

/**
 * Get patient's appointments
 * @param {string} status - Optional: PENDING, COMPLETED, CANCELLED
 * @param {number} page - Current page number
 */
export const getPatientAppointments = async (status = "", page = 1) => {
  const params = { page };
  if (status) params.status = status;
  const res = await axios.get(`${BASE_URL}/appointments/patient`, { params });
  return res.data;
};

/**
 * Cancel a patient's appointment
 * @param {string} appointmentId - Appointment ID
 */
export const cancelAppointment = async (appointmentId) => {
  if (!appointmentId) throw new Error("Appointment ID is required");
  const res = await axios.patch(`${BASE_URL}/appointments/update-status`, {
    status: "CANCELLED",
    appointment_id: appointmentId,
  });
  return res.data;
};
