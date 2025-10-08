import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const HotelDetails = () => {
  const { token } = useContext(AuthContext);
  const { id } = useParams(); // Hotel ID from URL
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [loadingBooking, setLoadingBooking] = useState(false);

  const baseURL = "https://hotel-booking-website-46ia.onrender.com";

  // Load hotel details & reviews
  useEffect(() => {
    axios
      .get(`${baseURL}/hotel-details/${id}/`)
      .then((res) => setHotel(res.data))
      .catch((err) => console.error("Error fetching hotel:", err));

    axios
      .get(`${baseURL}/hotels/${id}/reviews/`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error("Error loading reviews:", err));
  }, [id]);

  // Booking Handler with dot loading + redirect
  const handleBooking = async () => {
    if (!token) return navigate("/login");
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    setLoadingBooking(true);
    try {
      const response = await axios.post(
        `${baseURL}/bookings/`,
        {
          hotel: hotel.id,
          check_in: checkIn,
          check_out: checkOut,
          adults,
          children,
          rooms,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Booking success:", response.data);

      // Wait a bit to show loader before redirect
      setTimeout(() => {
        navigate("/bookings");
      }, 5);
    } catch (error) {
      console.error("Booking failed:", error);
      alert(error.response?.data?.detail || "Booking failed ❌");
    } finally {
      setLoadingBooking(false);
    }
  };

  // Submit review
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please login to add a review.");
      return;
    }
    try {
      const res = await axios.post(
        `${baseURL}/hotels/${id}/reviews/`,
        newReview,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews([...reviews, res.data]);
      setNewReview({ rating: 5, comment: "" });
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Failed to submit review.");
    }
  };

  if (!hotel)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-gray-600">Loading hotel details...</p>
      </div>
    );

  return (
    <div className="flex flex-col lg:flex-row justify-center min-h-screen p-6 bg-gray-100 gap-6">
      {/* Left: Hotel Info */}
      <div className="flex-1">
        <img
          src={
            hotel.image
              ? hotel.image.startsWith("/media/")
                ? `${baseURL}${hotel.image}`
                : hotel.image
              : "https://via.placeholder.com/800x400?text=No+Image"
          }
          alt={hotel.name}
          className="w-full h-80 object-cover rounded-2xl shadow-lg mb-6"
        />

        <h2 className="text-3xl font-bold mb-2 text-blue-800">{hotel.name}</h2>
        <p className="text-gray-600 mb-1">
          <strong>Address:</strong> {hotel.address}
        </p>
        <p className="text-gray-600 mb-3">
          <strong>Location:</strong> {hotel.location}
        </p>
        <p className="text-gray-700 mb-3">{hotel.description}</p>
        <p className="font-semibold text-xl text-blue-600 mb-4">
          Price per night: ৳ {hotel.price_per_night}
        </p>

        {/* Booking Form */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-4">
          <div className="mb-2">
            <label className="block font-semibold">Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="mb-2">
            <label className="block font-semibold">Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="mb-2 flex gap-2">
            <div className="flex-1">
              <label className="block font-semibold">Adults</label>
              <input
                type="number"
                min="1"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div className="flex-1">
              <label className="block font-semibold">Children</label>
              <input
                type="number"
                min="0"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div className="flex-1">
              <label className="block font-semibold">Rooms</label>
              <input
                type="number"
                min="1"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full p-2 border rounded-lg"
              />
            </div>
          </div>

          {/* Book Now Button */}
          <button
            type="button"
            onClick={handleBooking}
            disabled={loadingBooking}
            className={`w-full py-2 rounded-lg text-white font-semibold mt-3 transition flex justify-center items-center ${
              loadingBooking ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loadingBooking ? (
              <div className="flex items-center space-x-1">
                <span className="animate-bounce">•</span>
                <span className="animate-bounce delay-150">•</span>
                <span className="animate-bounce delay-300">•</span>
              </div>
            ) : (
              "Book Now"
            )}
          </button>
        </div>
      </div>

      {/* Right: Reviews */}
      <div className="w-full lg:w-1/3 bg-white p-6 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-bold mb-4 text-blue-800">Reviews</h3>

        {/* Add Review */}
        {token && (
          <form onSubmit={handleSubmitReview} className="mt-4">
            <h4 className="font-semibold mb-2">Add Your Review</h4>
            <label className="block text-sm mb-1">Rating (1–5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={newReview.rating}
              onChange={(e) =>
                setNewReview({ ...newReview, rating: e.target.value })
              }
              className="w-full p-2 border rounded-lg mb-2"
              required
            />
            <textarea
              rows="3"
              value={newReview.comment}
              onChange={(e) =>
                setNewReview({ ...newReview, comment: e.target.value })
              }
              placeholder="Write your comment..."
              className="w-full p-2 border rounded-lg mb-2"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Submit Review
            </button>
          </form>
        )}

        {/* List of Reviews */}
        {reviews.length > 0 ? (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="border-b border-gray-200 pb-3 mb-3 last:border-b-0"
            >
              <p className="font-semibold text-yellow-600">⭐ {rev.rating}/5</p>
              <p className="text-gray-700">{rev.comment}</p>
              <p className="text-xs text-gray-500 mt-1">
                Posted on {new Date(rev.created_at).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No reviews yet. Be the first!</p>
        )}
      </div>
    </div>
  );
};

export default HotelDetails;
