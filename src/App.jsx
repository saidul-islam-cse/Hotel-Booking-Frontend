import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Verify from "./pages/Verify";
import Hotels from "./pages/Hotels";
import Wallet from "./pages/Wallet";
import Bookings from "./pages/Bookings";
import HotelDetails from "./pages/HotelDetails";
import Profile from "./pages/Profile";
import TransactionHistory from "./pages/TransactionHistory";
import Footer from "./components/Footer";

// 🔒 Protected Route
const PrivateRoute = ({ children }) => {
  const { token } = React.useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="p-4">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
             <Route path="/verify/:uid/:token" element={<Verify />} />

            {/* Private Routes */}
            <Route path="/" element={<PrivateRoute><Hotels /></PrivateRoute>} />
            <Route path="/wallet" element={<PrivateRoute><Wallet /></PrivateRoute>} />
            <Route path="/bookings" element={<PrivateRoute><Bookings /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="/history" element={<PrivateRoute><TransactionHistory /></PrivateRoute>} />
            <Route path="/hotel/:id" element={<PrivateRoute><HotelDetails /></PrivateRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </AuthProvider>
  );
}


