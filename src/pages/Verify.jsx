import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your email... Please wait.");
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";
  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.get(`${baseURL}/verify/${uid}/${token}/`);
        setMessage("✅ Email verified successfully! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } catch (err) {
        setMessage("❌ Invalid or expired verification link.");
      }
    };
    verifyEmail();
  }, [uid, token, navigate]);

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <div className="bg-white p-6 shadow rounded-xl w-96 text-center">
        <h2 className="text-2xl font-semibold mb-4">Email Verification</h2>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default Verify;
