import React from "react";
import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";
  const imageUrl = hotel.image
    ? hotel.image.startsWith("/media/")
      ? `${baseURL}${hotel.image}`
      : hotel.image
    : "https://via.placeholder.com/400x200?text=No+Image";

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-1 duration-300">
      <img
        src={imageUrl}
        alt={hotel.name}
        className="w-full h-60 object-cover rounded-t-2xl"
      />

      <div className="p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 truncate">
            {hotel.name}
          </h2>
          <p className="text-gray-500 mt-1 truncate">{hotel.location}</p>
          <p className="text-blue-600 font-bold mt-2">
            ৳ {hotel.price_per_night} / night
          </p>

          {hotel.max_rating ? (
            <p className="text-yellow-500 font-semibold mt-2">
              ⭐ {hotel.max_rating}/5
            </p>
          ) : (
            <p className="text-gray-400 text-sm mt-2">No ratings yet</p>
          )}
        </div>

        {/* Link to hotel details page */}
        <Link
          to={`/hotel/${hotel.id}`}
          className="mt-4 w-full text-center bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default HotelCard;
