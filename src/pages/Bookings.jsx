import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Bookings = () => {
  const { token } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseURL}/bookings/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // 👇 Reverse order (latest first)
      setBookings([...res.data].reverse());
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchBookings();
  }, [token]);

  const handleCancel = async (bookingId) => {
    try {
      const res = await axios.post(
        `${baseURL}/cancel-booking/${bookingId}/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.detail);
      fetchBookings(); // Refresh bookings
      setTimeout(() => setMessage(""), 4000);
    } catch (err) {
      console.error("Error cancelling booking:", err);
      setMessage(err.response?.data?.detail || "Failed to cancel booking");
      setTimeout(() => setMessage(""), 4000);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-gray-600">
        Loading bookings...
      </div>
    );

  if (bookings.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-600">
        <h2 className="text-2xl font-bold mb-4">📘 My Bookings</h2>
        <p>You currently have no bookings.</p>
      </div>
    );

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">📘 My Bookings</h2>

      {message && (
        <p className="mb-4 text-green-600 font-semibold">{message}</p>
      )}

      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white shadow-md rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center"
          >
            <div className="mb-2 md:mb-0">
              <h3 className="text-xl font-semibold text-gray-800">
                {b.hotel_name || b.hotel}
              </h3>
              <p className="text-gray-600">
                {new Date(b.check_in).toLocaleDateString()} →{" "}
                {new Date(b.check_out).toLocaleDateString()} | Rooms: {b.rooms} | Adults: {b.adults} | Children: {b.children}
              </p>
              <p className="text-blue-600 font-semibold">
                Total Paid: ৳ {b.total_price}
              </p>
              <p
                className={`font-semibold ${
                  b.status === "cancelled"
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                Status: {b.status}
              </p>
            </div>

            {b.status !== "cancelled" && (
              <button
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition mt-2 md:mt-0"
                onClick={() => handleCancel(b.id)}
              >
                Cancel Booking
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
