import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${baseURL}/profiles/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setPhoneNumber(res.data.phone_number || "");
      } catch (err) {
        console.error("Error fetching profile:", err);
        setMessage("Failed to fetch profile ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token]);

  const handleSave = async () => {
    if (!phoneNumber.trim()) {
      setMessage("Phone number cannot be empty ❌");
      return;
    }

    setSaving(true);
    try {
      const res = await axios.put(
        `${baseURL}/profiles/`,
        { phone_number: phoneNumber },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(res.data);
      setEditing(false);
      setMessage("Profile updated successfully ✅");
    } catch (err) {
      console.error("Error updating profile:", err);
      setMessage("Failed to update profile ❌");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen text-lg text-gray-600">
      Loading profile...
    </div>
  );

  if (!profile) return (
    <div className="flex justify-center items-center min-h-screen text-lg text-gray-600">
      No profile found
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
          My Profile
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Name</label>
          <p className="text-gray-800">
            {profile.user.first_name} {profile.user.last_name}
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Email</label>
          <p className="text-gray-800">{profile.user.email}</p>
        </div>

        {/* Phone Number */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Phone Number</label>
          {editing ? (
            <input
              type="text"
              className="w-full border rounded-lg p-2"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter phone number"
            />
          ) : (
            <p className="text-gray-800">{profile.phone_number || "-"}</p>
          )}
        </div>

        {/* Wallet */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Wallet Balance</label>
          <p className="text-gray-800">৳ {profile.wallet_balance}</p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          {editing ? (
            <>
              <button
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                onClick={() => {
                  setEditing(false);
                  setPhoneNumber(profile.phone_number);
                }}
                disabled={saving}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </div>

        {message && (
          <p className="text-center mt-4 text-sm text-green-600 font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Profile;
