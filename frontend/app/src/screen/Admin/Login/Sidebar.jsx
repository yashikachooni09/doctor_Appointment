// // src/components/Sidebar.js
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserMd, FaCalendarCheck, FaSignOutAlt, FaPlusCircle, FaList } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    // ✅ Doctor token remove karo
    localStorage.removeItem("doctorToken");
    

    // ✅ Toast message
    toast.success("Doctor logged out successfully!", {
      position: "top-center",
      autoClose: 2000,
    });

    // ✅ Redirect after small delay so toast dikh sake
    setTimeout(() => {
      navigate("/doctor/login");
    }, 500);
  };

  return (
    <div className="sidebar">
      <h3 className="logo">MediCare</h3>
      <ul className="sidebar-menu">
        <li className={isActive("/dashboard") ? "active" : ""}>
          <Link to="/admin/dashboard" className="sidebar-link"><FaUserMd /> Dashboard</Link>
        </li>
        <li className={isActive("/add-doctor") ? "active" : ""}>
          <Link to="/admin/add-doctor" className="sidebar-link"><FaPlusCircle /> Add Doctor</Link>
        </li>
        <li className={isActive("/doctor-list") ? "active" : ""}>
          <Link to="/admin/doctor-list" className="sidebar-link"><FaList /> Doctor List</Link>
        </li>
        <li className={isActive("/appointments") ? "active" : ""}>
          <Link to="/admin/appointments" className="sidebar-link"><FaCalendarCheck /> Appointments</Link>
        </li>
        <li>
          {/* Logout button */}
          <button onClick={handleLogout} className="sidebar-link logout-btn">
            <FaSignOutAlt /> Logout
          </button>
        </li>
      </ul>
    </div>
  );
};


