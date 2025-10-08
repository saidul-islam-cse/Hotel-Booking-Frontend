import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }

    try {
      const res = await register({
        first_name: firstName,
        last_name: lastName,
        email,
        password,
      });

      if (res.success) {
        setMessage("✅ Registration successful! Please check your email.");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        // Backend থেকে error message ধরো
        if (res.message?.email) {
          setMessage(`❌ ${res.message.email[0]}`);
        } else if (res.message?.password) {
          setMessage(`❌ ${res.message.password[0]}`);
        } else if (res.message?.detail) {
          setMessage(`❌ ${res.message.detail}`);
        } else {
          setMessage("❌ Registration failed. Please try again.");
        }
      }
    } catch (error) {
      // Network বা server error হলে
      setMessage("❌ Server error. Please try again later.");
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh] bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow-lg rounded-xl w-96"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center text-blue-700">
          Register
        </h2>

        <input
          type="text"
          placeholder="First Name"
          className="border p-2 w-full mb-3 rounded"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          className="border p-2 w-full mb-3 rounded"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="border p-2 w-full mb-3 rounded"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {/* Error / Success Message */}
        {message && (
          <p
            className={`text-center mb-3 ${
              message.includes("❌") ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700 transition"
        >
          Register
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
