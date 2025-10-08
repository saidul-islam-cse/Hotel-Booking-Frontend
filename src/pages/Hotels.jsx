import React, { useEffect, useState } from "react";
import axios from "axios";
import HotelCard from "../components/HotelCard";
import { MagnifyingGlassIcon, UsersIcon, CalendarDaysIcon, MapPinIcon } from "@heroicons/react/24/solid";


const baseURL = "https://hotel-booking-website-46ia.onrender.com";
const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useState({
    location: "",
    check_in: "",
    check_out: "",
    adults: 2,
    children: 0,
    rooms: 1,
  });

  // ✅ Fetch all hotels
  const fetchAllHotels = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseURL}/hotels/`);
      setHotels(res.data);
    } catch (err) {
      console.error("Error fetching hotels:", err);
      setError("Failed to load hotels.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Search hotels via API
  const searchHotels = async () => {
    setLoading(true);
    setError("");

    const { location, check_in, check_out, adults, children, rooms } = searchParams;

    // Convert to Date for comparison
    if (check_in && check_out && new Date(check_in) > new Date(check_out)) {
      setError("Check-out date must be after check-in date.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${baseURL}/search/`, {
        params: { location, check_in, check_out, adults, children, rooms },
      });
      setHotels(res.data.results || []);
    } catch (err) {
      console.error("Search error:", err);
      setError("No hotels found for your search.");
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllHotels();
  }, []);

  const handleChange = (e) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  const adjustGuestCount = (type, field) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]:
        type === "inc"
          ? prev[field] + 1
          : Math.max(field === "adults" || field === "rooms" ? 1 : 0, prev[field] - 1),
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchHotels();
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        🏨 Find Your Perfect Stay
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap gap-2 bg-white shadow-lg rounded-2xl p-4 items-center justify-center border"
      >
        {/* Location */}
        <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2 flex-grow sm:flex-grow-0">
          <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />
          <input
            type="text"
            name="location"
            placeholder="Where are you going?"
            value={searchParams.location}
            onChange={handleChange}
            className="bg-transparent outline-none w-40 sm:w-52"
          />
        </div>

        {/* Check-in */}
        <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
          <CalendarDaysIcon className="h-5 w-5 text-gray-400 mr-2" />
          <input
            type="date"
            name="check_in"
            value={searchParams.check_in}
            onChange={handleChange}
            className="bg-transparent outline-none"
          />
        </div>

        {/* Check-out */}
        <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
          <CalendarDaysIcon className="h-5 w-5 text-gray-400 mr-2" />
          <input
            type="date"
            name="check_out"
            value={searchParams.check_out}
            onChange={handleChange}
            className="bg-transparent outline-none"
          />
        </div>

        {/* Guests */}
        <div
          className="relative flex items-center bg-gray-50 rounded-lg px-3 py-2 cursor-pointer"
          onClick={() => setShowGuestModal(!showGuestModal)}
        >
          <UsersIcon className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-gray-700 text-sm whitespace-nowrap">
            {searchParams.adults} adults · {searchParams.children} children · {searchParams.rooms} room
          </span>

          {showGuestModal && (
            <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 z-50 w-64">
              {["adults", "children", "rooms"].map((type) => (
                <div
                  key={type}
                  className="flex justify-between items-center py-2 border-b last:border-0"
                >
                  <span className="capitalize text-gray-700">{type}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustGuestCount("dec", type)}
                      className="px-2 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="min-w-[20px] text-center font-semibold">
                      {searchParams[type]}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustGuestCount("inc", type)}
                      className="px-2 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="mt-3 w-full bg-blue-600 text-white py-1 rounded-lg"
                onClick={() => setShowGuestModal(false)}
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
        >
          <MagnifyingGlassIcon className="h-5 w-5 inline-block mr-1" />
          Search
        </button>
      </form>

      {error && (
        <p className="text-red-600 font-semibold mt-4 text-center">{error}</p>
      )}

      {/* Hotel Cards */}
      {loading ? (
        <div className="flex justify-center items-center h-64 text-lg font-semibold text-gray-600">
          Loading hotels...
        </div>
      ) : hotels.length === 0 ? (
        <div className="text-center text-gray-500 mt-10 text-lg">
          No hotels found 😔
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Hotels;
