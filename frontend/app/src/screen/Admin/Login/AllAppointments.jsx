// import { Sidebar } from "./Sidebar";
// import "./index.css";
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export const AllAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3005/admin/all")
//       .then((res) => {
//         setAppointments(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching appointments:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <div className="appointments-container">
//         <Sidebar />
//         <div className="appointments-content">
//           <div className="appointments-header">
//             <h2>All Appointments</h2>
//           </div>
//           <p className="loading-text">Loading appointments...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="appointments-container">
//       <Sidebar />

//       <div className="appointments-content">
//         <div className="appointments-header">
//           <h2>All Appointments</h2>
//           <p className="header-subtitle">Manage all patient appointments in one place.</p>
//         </div>

//         {appointments.length === 0 ? (
//           <div className="no-appointments">
//             <p>No appointments found.</p>
//           </div>
//         ) : (
//           <div className="table-wrapper">
//             <table className="appointments-table">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Patient</th>
//                   <th>Phone</th>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Doctor</th>
//                   <th>Fees</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {appointments.map((app, index) => (
//                   <tr key={app._id}>
//                     <td>{index + 1}</td>

//                     {/* Patient */}
//                     <td>
//                       <div className="profile-cell">
//                         <img
//                           src={app.user?.profileImage || "/default-avatar.png"}
//                           alt={app.user?.name}
//                           className="avatar"
//                           onError={(e) => (e.target.src = "/default-avatar.png")}
//                         />
//                         <span className="patient-name">{app.user?.name || "Unknown"}</span>
//                       </div>
//                     </td>

//                     {/* Phone */}
//                     <td>{app.user?.phone || "N/A"}</td>

//                     {/* Date */}
//                     <td>{new Date(app.date).toLocaleDateString()}</td>

//                     {/* Time */}
//                     <td>{app.time}</td>

//                     {/* Doctor */}
//                     <td>
//                       <div className="profile-cell">
//                         <img
//                           src={app.doctor?.image || "/default-doctor.png"}
//                           alt={app.doctor?.name}
//                           className="avatar"
//                           onError={(e) => (e.target.src = "/default-doctor.png")}
//                         />
//                         <span>{app.doctor?.name || "Unknown"}</span>
//                       </div>
//                     </td>

//                     {/* Fees */}
//                     <td>₹{app.doctor?.fees?.toLocaleString() || "0"}</td>

//                     {/* Status */}
//                     <td>
//                       <span
//                         className={`status-badge status-${app.status.toLowerCase()}`}
//                       >
//                         {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };


import { Sidebar } from "./Sidebar";
import "./index.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";


export const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3005/admin/all")
      .then((res) => {
        setAppointments(res.data);
        setFilteredAppointments(res.data); // initialize filtered data
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching appointments:", err);
        setLoading(false);
      });
  }, []);

  // Function to handle search
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = appointments.filter((app) => {
      const patientName = app.user?.name?.toLowerCase() || "";
      const doctorName = app.doctor?.name?.toLowerCase() || "";
      const date = new Date(app.date).toLocaleDateString().toLowerCase();
      const time = app.time?.toLowerCase() || "";

      return (
        patientName.includes(query) ||
        doctorName.includes(query) ||
        date.includes(query) ||
        time.includes(query)
      );
    });

    setFilteredAppointments(filtered);
  };

  if (loading) {
    return (
      <div className="appointments-container">
        <Sidebar />
        <div className="appointments-content">
          <div className="appointments-header">
            <h2>All Appointments</h2>
          </div>
          <p className="loading-text">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="appointments-container">
      <Sidebar />

      <div className="appointments-content">
        <div className="appointments-header">
          <h2>All Appointments</h2>
          {/* <p className="header-subtitle">
            Manage all patient appointments in one place.
          </p> */}

          {/* Search Bar */}
        <div className="search-bar">
  <FaSearch className="search-icon" />
  <input
    type="text"
   
    placeholder="Search by patient, doctor"
    value={searchQuery}
    onChange={handleSearch}
    className="search-input"
  />
</div>

        </div>

        {filteredAppointments.length === 0 ? (
          <div className="no-appointments">
            <p>No appointments found.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Doctor</th>
                  <th>Fees</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((app, index) => (
                  <tr key={app._id}>
                    <td>{index + 1}</td>

                    {/* Patient */}
                    <td>
                      <div className="profile-cell">
                        <img
                          src={app.user?.profileImage || "/default-avatar.png"}
                          alt={app.user?.name}
                          className="avatar"
                          onError={(e) => (e.target.src = "/default-avatar.png")}
                        />
                        <span className="patient-name">
                          {app.user?.name || "Unknown"}
                        </span>
                      </div>
                    </td>

                    {/* Phone */}
                    <td>{app.user?.phone || "N/A"}</td>

                    {/* Date */}
                    <td>{new Date(app.date).toLocaleDateString()}</td>

                    {/* Time */}
                    <td>{app.time}</td>

                    {/* Doctor */}
                    <td>
                      <div className="profile-cell">
                        <img
                          src={app.doctor?.image || "/default-doctor.png"}
                          alt={app.doctor?.name}
                          className="avatar"
                          onError={(e) => (e.target.src = "/default-doctor.png")}
                        />
                        <span>{app.doctor?.name || "Unknown"}</span>
                      </div>
                    </td>

                    {/* Fees */}
                    <td>₹{app.doctor?.fees?.toLocaleString() || "0"}</td>

                    {/* Status */}
                    <td>
                      <span
                        className={`status-badge status-${app.status.toLowerCase()}`}
                      >
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
