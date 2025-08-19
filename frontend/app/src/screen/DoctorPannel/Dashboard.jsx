
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Sidebar } from "./Sidebar";
// import "./index.css";
// import {jwtDecode} from "jwt-decode"; 

// export const DocDashboard = () => {
//   const [doctorId, setDoctorId] = useState(null);
//   const [earnings, setEarnings] = useState(0);
//   const [appointmentsCount, setAppointmentsCount] = useState(0);
//   const [appointments, setAppointments] = useState([]);
//   const [pendingCount, setPendingCount] = useState(0);


//   // Extract doctorId from token
// useEffect(() => {
//   const token = localStorage.getItem("doctorToken");
//   if (token) {
//     try {
//       const decoded = jwtDecode(token);
//       if (decoded?._id) {  
//         setDoctorId(decoded._id);
//       } else {
//         console.warn("Doctor ID not found in token");
//       }
//     } catch (err) {
//       console.error("Invalid token", err);
//     }
//   }
// }, []);

//   // Fetch dashboard data when doctorId is available
//   useEffect(() => {
//     if (!doctorId) return;

//     axios
//       .get(`http://localhost:3005/doctor/earnings/${doctorId}`)
//       .then((res) => {
//         setEarnings(res.data.totalEarnings || 0);
//         setAppointmentsCount(res.data.totalAppointments || 0);
//       })
//       .catch((err) => console.error("Earnings fetch error:", err));

//     axios
//       .get(`http://localhost:3005/doctor/appointment/today/${doctorId}`)
//       .then((res) => setAppointments(res.data || []))
//       .catch((err) => console.error("Appointments fetch error:", err));
//   }, [doctorId]);

//   useEffect(()=>
//   {
// axios
//   .get(`http://localhost:3005/doctor/appointments/pending/${doctorId}`)
//   .then((res) => {
//     setPendingCount(res.data.totalPending || 0);
//   })
//   .catch((err) => console.error("Pending fetch error:", err));

//   },[])
//   return (
//     <div className="dashboard-wrapper">
//       <Sidebar />
//       <div className="dashboard-main-container">
//         {/* Top Cards */}
//         <div className="cards-container">
//           <div className="card earnings-card">
//             <h3>Total Earnings</h3>
//             <p>₹{earnings}</p>
//           </div>

//           <div className="card appointments-card">
//             <h3>Total Appointments</h3>
//             <p>{appointmentsCount} appointments</p>
//           </div>

//         <div className="card other-card">
//   <h3>Pending</h3>
//   <p>{pendingCount} appointments</p>
// </div>


//         <div className="appointments-section">
//           <h3>Today's Appointments</h3>
//           {appointments.length === 0 ? (
//             <p className="no-appointments">No appointments today</p>
//           ) : (
//             <table className="appointments-table">
//               <thead>
//                 <tr>
//                   <th>Patient Name</th>
//                   <th>Email</th>
//                   <th>Date & Time</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {appointments.map((a) => (
//                   <tr key={a._id}>
//                     <td>{a.user?.name || "N/A"}</td>
//                     <td>{a.user?.email || "N/A"}</td>
//                     <td>{a.date} {a.time}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Sidebar } from "./Sidebar";
import "./index.css";
import { jwtDecode } from "jwt-decode";

export const DocDashboard = () => {
  const [doctorId, setDoctorId] = useState(null);
  const [earnings, setEarnings] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [appointments, setAppointments] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);

  // ✅ Extract doctorId from token
  useEffect(() => {
    const token = localStorage.getItem("doctorToken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded?._id) {
          setDoctorId(decoded._id);
        } else {
          console.warn("Doctor ID not found in token");
        }
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  // ✅ Fetch earnings & total appointments
  useEffect(() => {
    if (!doctorId) return;

    axios
      .get(`http://localhost:3005/doctor/earnings/${doctorId}`)
      .then((res) => {
        setEarnings(res.data.totalEarnings || 0);
        setAppointmentsCount(res.data.totalAppointments || 0);
      })
      .catch((err) => console.error("Earnings fetch error:", err));

    axios
      .get(`http://localhost:3005/doctor/appointment/today/${doctorId}`)
      .then((res) => setAppointments(res.data || []))
      .catch((err) => console.error("Appointments fetch error:", err));
  }, [doctorId]);

  // ✅ Fetch pending appointments count
useEffect(() => {
  if (!doctorId) return;

  const token = localStorage.getItem("doctorToken");
  axios
    .get("http://localhost:3005/doctor/appointments/pending", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      setPendingCount(res.data.totalPending || 0);
    })
    .catch((err) => console.error("Pending fetch error:", err));
}, [doctorId]);

  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      <div className="dashboard-main-container">
        {/* Top Cards */}
        <div className="cards-container">
          <div className="card earnings-card">
            <h5>Total Earnings</h5>
            <p>₹{earnings}</p>
          </div>

          <div className="card appointments-card">
            <h5>Confirm Appointments</h5>
            <p>{appointmentsCount} appointments</p>
          </div>

          <div className="card other-card">
            <h5>Pending Appointments</h5>
            <p>{pendingCount} appointments</p>
          </div>
        </div>

       <div className="appointments-section">
  <h3>Today's Appointments</h3>
  {appointments.length === 0 ? (
    <p className="no-appointments">No appointments today</p>
  ) : (
    <table className="appointments-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient Name</th>
          <th>Email</th>
          <th>Date & Time</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((a, index) => (
          <tr key={a._id}>
            <td>{index + 1}</td>
            <td>{a.user?.name || "N/A"}</td>
            <td>{a.user?.email || "N/A"}</td>
            <td>{a.date} {a.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>

      </div>
    </div>
  );
};
