import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const TransactionHistory = () => {
  const { token } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await axios.get(`${baseURL}/transactions/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(res.data);
      } catch (err) {
        console.error("Error fetching wallet info:", err);
        setError("Failed to load transactions.");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchTransactions();
  }, [token]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-gray-600">
        Loading transactions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-red-600">
        {error}
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-gray-500">
        No transactions found 😔
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Transaction History
      </h2>
      <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
        <table className="w-full text-left min-w-[500px]">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-2 capitalize">{tx.transaction_type}</td>
                <td className="px-4 py-2 font-semibold">৳ {tx.amount}</td>
                <td className="px-4 py-2">
                  {new Date(tx.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
