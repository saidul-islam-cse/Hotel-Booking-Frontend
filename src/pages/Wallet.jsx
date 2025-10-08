import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Wallet = () => {
  const { token } = useContext(AuthContext);
  const [amount, setAmount] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";

  // Fetch current wallet balance on mount
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await axios.get(`${baseURL}/profiles/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBalance(res.data.wallet_balance);
      } catch (err) {
        console.error("Error fetching wallet balance:", err);
        setMessage("Failed to load wallet balance ❌");
      }
    };
    if (token) fetchBalance();
  }, [token]);

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) < 500) {
      setMessage("❌ Please enter an amount ≥ 500");
      return;
    }

    try {
      const res = await axios.post(
        `${baseURL}/wallet/deposit/`,
        { amount: parseFloat(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBalance(res.data.new_balance); // Update balance live
      setMessage(`✅ Deposit successful! New balance: ৳ ${res.data.new_balance}`);
      setAmount("");
    } catch (err) {
      console.error("Deposit error:", err);
      setMessage(err.response?.data?.detail || "Deposit failed ❌");
    }

    setTimeout(() => setMessage(""), 5000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">
          Deposit Wallet
        </h2>

        <p className="text-center text-lg mb-6">
          Current Balance:{" "}
          <span className="font-bold text-blue-600">
            ৳ {balance !== null ? balance : "Loading..."}
          </span>
        </p>

        <input
          type="number"
          placeholder="Enter amount (>= 500)"
          className="w-full p-3 border rounded-lg mb-4"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          onClick={handleDeposit}
        >
          Deposit
        </button>

        {message && (
          <p
            className={`mt-4 text-center text-sm font-semibold ${
              message.includes("❌") ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Wallet;
