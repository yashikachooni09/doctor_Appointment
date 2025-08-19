// src/components/Sidebar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserMd, FaCalendarCheck, FaSignOutAlt, FaPlusCircle, FaList } from "react-icons/fa";
// import "./index.css";

export const Sidebar = () => {
  const location = useLocation(); 

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <h3 className="logo">MediCare</h3>
      <ul className="sidebar-menu">
        <li className={isActive("/dashboard") ? "active" : ""}>
          <Link to="/doctor/dashboard" className="sidebar-link"><FaUserMd /> Dashboard</Link>
        </li>
        <li className={isActive("/add-doctor") ? "active" : ""}>
          <Link to="/doctor/appointment" className="sidebar-link"><FaPlusCircle /> Appointments</Link>
        </li>
        <li className={isActive("/doctor-list") ? "active" : ""}>
          <Link to="/doctor/profile" className="sidebar-link"><FaList /> Profile</Link>
        </li>
      
        <li>
          <Link to="/logout" className="sidebar-link"><FaSignOutAlt /> Logout</Link>
        </li>
      </ul>
    </div>
  );
};






// // // src/components/Sidebar.js
// // src/components/Sidebar.js
// import React, { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { FaUserMd, FaPlusCircle, FaList, FaSignOutAlt } from "react-icons/fa";
// import axios from "axios";

// export const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [doctor, setDoctor] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("doctorToken");
//     if (!token) {
//       setLoading(false);
//       return;
//     }

//     axios
//       .get("http://localhost:3005/doctor/profile", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         // Check if backend sends doctor object directly
//         setDoctor(res.data.doctor || res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching doctor profile:", err);
//         setDoctor(null);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("doctorToken");
//     localStorage.removeItem("isLogin");
//     setDoctor(null);
//     navigate("/doctor/login");
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <div className="sidebar" style={{ width: "250px", padding: "10px", borderRight: "1px solid #ddd" }}>
//       {/* Doctor Image & Name */}
//      {loading ? (
//   <div>Loading...</div>
// ) : doctor ? (
//   <div className="sidebar-profile">
//     <img
//       src={doctor?.image || "http://localhost:3005/uploads/doctor/default.png"}
//       alt={doctor?.name || "Doctor"}
//       style={{ height: "90px", width: "90px", borderRadius: "50%", objectFit: "cover", border: "3px solid #007bff" }}
//       onError={(e) => (e.target.src = "http://localhost:3005/uploads/doctor/default.png")}
//     />
//     <h5>{doctor?.name || "Unknown"}</h5>
//     <p>{doctor?.speciality || "N/A"}</p>
//   </div>
// ) : (
//   <div style={{ color: "red" }}>Doctor not found</div>
// )}


//       {/* Sidebar Menu */}
//       <ul className="sidebar-menu" style={{ listStyle: "none", padding: 0 }}>
//         <li className={isActive("/doctor/dashboard") ? "active" : ""}>
//           <Link to="/doctor/dashboard" className="sidebar-link" style={{ textDecoration: "none", color: "#333", display: "flex", alignItems: "center", padding: "10px 0" }}>
//             <FaUserMd style={{ marginRight: "8px" }} /> Dashboard
//           </Link>
//         </li>
//         <li className={isActive("/doctor/appointment") ? "active" : ""}>
//           <Link to="/doctor/appointment" className="sidebar-link" style={{ textDecoration: "none", color: "#333", display: "flex", alignItems: "center", padding: "10px 0" }}>
//             <FaPlusCircle style={{ marginRight: "8px" }} /> Appointments
//           </Link>
//         </li>
//         <li className={isActive("/doctor/profile") ? "active" : ""}>
//           <Link to="/doctor/profile" className="sidebar-link" style={{ textDecoration: "none", color: "#333", display: "flex", alignItems: "center", padding: "10px 0" }}>
//             <FaList style={{ marginRight: "8px" }} /> Profile
//           </Link>
//         </li>
//         <li>
//           <button
//             onClick={handleLogout}
//             className="sidebar-link"
//             style={{
//               border: "none",
//               background: "transparent",
//               cursor: "pointer",
//               width: "100%",
//               textAlign: "left",
//               display: "flex",
//               alignItems: "center",
//               padding: "10px 0",
//               color: "#333",
//             }}
//           >
//             <FaSignOutAlt style={{ marginRight: "8px" }} /> Logout
//           </button>
//         </li>
//       </ul>
//     </div>
//   );
// };


