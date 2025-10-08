import React, { useState } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const baseURL = "https://hotel-booking-website-46ia.onrender.com";

  // 🔹 Login function
  const login = async (email, password) => {
    try {
      const res = await axios.post(`${baseURL}/api/token/`, { email, password });
      const data = res.data;
      setToken(data.access);
      localStorage.setItem("token", data.access);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.detail || "Login failed ❌",
      };
    }
  };

 const register = async (userData) => {
  try {
    const res = await axios.post(`${baseURL}/register/`, userData);
    return { success: true, message: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

  // 🔹 Logout function
  const logout = () => {
    setToken("");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

