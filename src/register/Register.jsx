// src/pages/auth/Register.jsx
import React, { useState } from "react";
import axios from "axios";
import regis from '../assets/image/login.webp';

const Register = () => {
    const [tab, setTab] = useState("PATIENT"); // "PATIENT" or "DOCTOR"
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        photo_url: "",
        specialization: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.name || !formData.email || !formData.password || (tab === "DOCTOR" && !formData.specialization)) {
            setError("Please fill all required fields.");
            return;
        }

        try {
            setLoading(true);
            const url =
                tab === "PATIENT"
                    ? "https://appointment-manager-node.onrender.com/api/v1/auth/register/patient"
                    : "https://appointment-manager-node.onrender.com/api/v1/auth/register/doctor";

            await axios.post(url, formData);

            setSuccess(`${tab} registration successful. You can now login.`);
            setFormData({ name: "", email: "", password: "", photo_url: "", specialization: "" });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 px-4 gap-15">
            <div>
                <img className="h-[350px]" src={regis} alt="" />
            </div>
            <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

                {/* Tab buttons */}
                <div className="flex mb-6 justify-center">
                    <button
                        onClick={() => setTab("PATIENT")}
                        className={`px-4 py-2 ${tab === "PATIENT" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                    >
                        Patient
                    </button>
                    <button
                        onClick={() => setTab("DOCTOR")}
                        className={`px-4 py-2 ml-2 ${tab === "DOCTOR" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                    >
                        Doctor
                    </button>
                </div>

                {error && <p className="text-red-500 mb-4">{error}</p>}
                {success && <p className="text-green-500 mb-4">{success}</p>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded mb-4"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded mb-4"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded mb-4"
                    />

                    {tab === "DOCTOR" && (
                        <input
                            type="text"
                            name="specialization"
                            placeholder="Specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded mb-4"
                        />
                    )}

                    <input
                        type="text"
                        name="photo_url"
                        placeholder="Photo URL (optional)"
                        value={formData.photo_url}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded mb-4"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
