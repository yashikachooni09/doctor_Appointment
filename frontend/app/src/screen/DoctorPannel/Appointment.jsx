// import { useEffect, useState } from "react";
// import { Table, Container, Spinner, Badge, Image } from "react-bootstrap";
// import { Sidebar } from "./Sidebar";
// import axios from "axios";
// import { toast } from "react-toastify";

// export const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const fetchAppointments = async () => {
//       try {
//         const token = localStorage.getItem("doctorToken");

//         if (!token) {
//           toast.error("Doctor not logged in");
//           setLoading(false);
//           return;
//         }

//         const res = await axios.get("http://localhost:3005/doctor/appointment", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (Array.isArray(res.data)) {
//           setAppointments(res.data);
//         } else if (res.data.appointments) {
//           setAppointments(res.data.appointments);
//         } else {
//           setAppointments([]);
//         }
//       } catch (err) {
//         console.error("Error fetching appointments:", err);
//         toast.error(err.response?.data?.message || "Failed to fetch appointments");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAppointments();
//   }, []);

//   // Filter appointments based on search term
//   const filteredAppointments = appointments.filter((appt) => {
//     const nameMatch = appt.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
//     const dateMatch = appt.date
//       ? new Date(appt.date).toLocaleDateString().includes(searchTerm)
//       : false;
//     const timeMatch = appt.time?.includes(searchTerm);

//     return nameMatch || dateMatch || timeMatch;
//   });

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <Container className="mt-4">
//         <div className="d-flex gap-96">
//         <h3 className="mb-4" style={{ color: "rgb(95, 111, 255)" }}>
//           Patient Appointments
//         </h3>

//         {/* Search bar */}
//         <div className="mb-3">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search by patient, date or time..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             style={{width:"400px",border:"2px solid #5f6fff" ,borderRadius:"30px"}}
//           />
//         </div>
//         </div>
//         {loading ? (
//           <div className="text-center mt-5">
//             <Spinner animation="border" variant="primary" />
//           </div>
//         ) : (
//           <Table striped bordered hover responsive className="shadow">
//             <thead style={{ backgroundColor: "rgb(95, 111, 255)", color: "white" }}>
//               <tr>
//                 <th>#</th>
//                 <th>Patient</th>
//                 <th>Phone</th>
//                 <th>Age</th>
//                 <th>Date</th>
//                 <th>Time</th>
//                 <th>Payment</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredAppointments.length > 0 ? (
//                 filteredAppointments.map((appt, index) => (
//                   <tr key={appt._id || index}>
//                     <td>{index + 1}</td>
//                     <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                       {appt.user?.profileImage ? (
//                         <Image
//                           src={appt.user.profileImage}
//                           alt="Patient"
//                           roundedCircle
//                           width={45}
//                           height={45}
//                           style={{ objectFit: "cover", border: "2px solid #eee" }}
//                         />
//                       ) : (
//                         <div
//                           style={{
//                             width: "45px",
//                             height: "45px",
//                             borderRadius: "50%",
//                             background: "#ccc",
//                           }}
//                         />
//                       )}
//                       <span style={{ fontWeight: "500", color: "#333" }}>
//                         {appt.user?.name || "N/A"}
//                       </span>
//                     </td>
//                     <td>{appt.user?.phone || "N/A"}</td>
//                     <td>{appt.user?.age || "N/A"}</td>
//                     <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>
//                     <td>{appt.time || "N/A"}</td>
//                     <td>
//                       {appt.status === "confirmed" ? (
//                         <Badge style={{ backgroundColor: "#4f8066", color: "white" }}>Online</Badge>
//                       ) : (
//                         <Badge style={{ backgroundColor: "#9d6cab", color: "black" }}>Cash</Badge>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="text-center text-muted">
//                     No appointments found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         )}
//       </Container>
//     </div>
//   );
// };


// import { useEffect, useState } from "react";
// import { Table, Container, Spinner, Badge, Image, Button } from "react-bootstrap";
// import { Sidebar } from "./Sidebar";
// import axios from "axios";
// import { toast } from "react-toastify";

// export const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

// const fetchAppointments = async () => {
//   try {
//     const token = localStorage.getItem("doctorToken");
//     if (!token) {
//       toast.error("Doctor not logged in");
//       setLoading(false);
//       return;
//     }

//     const res = await axios.get("http://localhost:3005/doctor/appointments/pending", {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     if (Array.isArray(res.data)) setAppointments(res.data);
//     else setAppointments([]);
//   } catch (err) {
//     console.error("Error fetching appointments:", err);
//     toast.error(err.response?.data?.message || "Failed to fetch appointments");
//   } finally {
//     setLoading(false);
//   }
// };

//   // Button Handlers
//   const handleConfirm = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/confirm-appointment`, { id });
//       toast.success("Appointment confirmed & email sent!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to confirm appointment");
//     }
//   };

//   const handleCancel = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/cancel/${id}`);
//       toast.success("Appointment cancelled!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to cancel appointment");
//     }
//   };

//   const filteredAppointments = appointments.filter((appt) => {
//     const nameMatch = appt.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
//     const dateMatch = appt.date
//       ? new Date(appt.date).toLocaleDateString().includes(searchTerm)
//       : false;
//     const timeMatch = appt.time?.includes(searchTerm);
//     return nameMatch || dateMatch || timeMatch;
//   });

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <Container className="mt-4">
//         <div className="d-flex gap-96">
//           <h3 className="mb-4" style={{ color: "rgb(95, 111, 255)" }}>
//             Patient Appointments
//           </h3>
//           <div className="mb-3">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Search by patient, date or time..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               style={{ width: "400px", border: "2px solid #5f6fff", borderRadius: "30px" }}
//             />
//           </div>
//         </div>

//         {loading ? (
//           <div className="text-center mt-5">
//             <Spinner animation="border" variant="primary" />
//           </div>
//         ) : (
//           <Table striped bordered hover responsive className="shadow">
//             <thead style={{ backgroundColor: "rgb(95, 111, 255)", color: "white" }}>
//               <tr>
//                 <th>#</th>
//                 <th>Patient</th>
//                 <th>Phone</th>
//                 <th>Age</th>
//                 <th>Date</th>
//                 <th>Time</th>
//                 <th>Payment</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredAppointments.length > 0 ? (
//                 filteredAppointments.map((appt, index) => (
//                   <tr key={appt._id || index}>
//                     <td>{index + 1}</td>
//                     <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                       {appt.user?.profileImage ? (
//                         <Image
//                           src={appt.user.profileImage}
//                           alt="Patient"
//                           roundedCircle
//                           width={45}
//                           height={45}
//                           style={{ objectFit: "cover", border: "2px solid #eee" }}
//                         />
//                       ) : (
//                         <div
//                           style={{
//                             width: "45px",
//                             height: "45px",
//                             borderRadius: "50%",
//                             background: "#ccc",
//                           }}
//                         />
//                       )}
//                       <span style={{ fontWeight: "500", color: "#333" }}>
//                         {appt.user?.name || "N/A"}
//                       </span>
//                     </td>
//                     <td>{appt.user?.phone || "N/A"}</td>
//                     <td>{appt.user?.age || "N/A"}</td>
//                     <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>
//                     <td>{appt.time || "N/A"}</td>

//                     {/* Payment Column */}
//                     <td>
//                       {appt.paymentType ? (
//                         <Badge bg={appt.paymentType === "Online" ? "info" : "secondary"}>
//                           {appt.paymentType}
//                         </Badge>
//                       ) : (
//                         <Badge bg="warning">Waiting Payment</Badge>
//                       )}
//                     </td>

//                     {/* Action Column */}
//                     <td>
//                       {appt.status === "pending" && appt.paymentType && (
//                         <Button size="sm" variant="success" className="me-1" onClick={() => handleConfirm(appt._id)}>
//                           Confirm
//                         </Button>
//                       )}
//                       {appt.status === "pending" && (
//                         <Button size="sm" variant="danger" onClick={() => handleCancel(appt._id)}>
//                           Cancel
//                         </Button>
//                       )}
//                       {appt.status === "confirmed" && <Badge bg="success">Confirmed</Badge>}
//                       {appt.status === "cancelled" && <Badge bg="secondary">Cancelled</Badge>}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="text-center text-muted">
//                     No appointments found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         )}
//       </Container>
//     </div>
//   );
// };




// import { useEffect, useState } from "react";
// import { Table, Container, Spinner, Badge, Image, Button } from "react-bootstrap";
// import { Sidebar } from "./Sidebar";
// import axios from "axios";
// import { toast } from "react-toastify";

// export const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Fetch appointments
//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem("doctorToken");
//       if (!token) {
//         toast.error("Doctor not logged in");
//         setLoading(false);
//         return;
//       }

//       const res = await axios.get(
//         "http://localhost:3005/doctor/appointments/pending",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       // Backend returns { totalPending, appointments }
//       setAppointments(res.data.appointments || []);
//     } catch (err) {
//       console.error("Error fetching appointments:", err);
//       toast.error(err.response?.data?.message || "Failed to fetch appointments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   // Confirm appointment
//   const handleConfirm = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/confirm-appointment`, { id });
//       toast.success("Appointment confirmed & email sent!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to confirm appointment");
//     }
//   };

//   // Cancel appointment
//   const handleCancel = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/cancel/${id}`);
//       toast.success("Appointment cancelled!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to cancel appointment");
//     }
//   };

//   // Search/filter
//   const filteredAppointments = appointments.filter((appt) => {
//     const nameMatch = appt.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
//     const dateMatch = appt.date
//       ? new Date(appt.date).toLocaleDateString().includes(searchTerm)
//       : false;
//     const timeMatch = appt.time?.includes(searchTerm);
//     return nameMatch || dateMatch || timeMatch;
//   });

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <Container className="mt-4">
//         <div className="d-flex gap-96">
//           <h3 className="mb-4" style={{ color: "rgb(95, 111, 255)" }}>
//             Patient Appointments
//           </h3>
//           <div className="mb-3">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Search by patient, date or time..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               style={{ width: "400px", border: "2px solid #5f6fff", borderRadius: "30px" }}
//             />
//           </div>
//         </div>

//         {loading ? (
//           <div className="text-center mt-5">
//             <Spinner animation="border" variant="primary" />
//           </div>
//         ) : (
//           <Table striped bordered hover responsive className="shadow">
//             <thead style={{ backgroundColor: "rgb(95, 111, 255)", color: "white" }}>
//               <tr>
//                 <th>#</th>
//                 <th>Patient</th>
//                 <th>Phone</th>
//                 <th>Age</th>
//                 <th>Date</th>
//                 <th>Time</th>
//                 <th>Payment</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredAppointments.length > 0 ? (
//                 filteredAppointments.map((appt, index) => (
//                   <tr key={appt._id || index}>
//                     <td>{index + 1}</td>
//                     <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                       {appt.user?.profileImage ? (
//                         <Image
//                           src={appt.user.profileImage}
//                           alt="Patient"
//                           roundedCircle
//                           width={45}
//                           height={45}
//                           style={{ objectFit: "cover", border: "2px solid #eee" }}
//                         />
//                       ) : (
//                         <div
//                           style={{
//                             width: "45px",
//                             height: "45px",
//                             borderRadius: "50%",
//                             background: "#ccc",
//                           }}
//                         />
//                       )}
//                       <span style={{ fontWeight: "500", color: "#333" }}>
//                         {appt.user?.name || "N/A"}
//                       </span>
//                     </td>
//                     <td>{appt.user?.phone || "N/A"}</td>
//                     <td>{appt.user?.age || "N/A"}</td>
//                     <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>
//                     <td>{appt.time || "N/A"}</td>

//                     {/* Payment Column */}
//                     <td>
//                       {appt.paymentType ? (
//                         <Badge bg={appt.paymentType === "Online" ? "info" : "secondary"}>
//                           {appt.paymentType}
//                         </Badge>
//                       ) : (
//                         <Badge bg="warning">Waiting Payment</Badge>
//                       )}
//                     </td>

//                     {/* Action Column */}
//                     <td>
//                       {appt.status === "pending" && appt.paymentType && (
//                         <Button size="sm" variant="success" className="me-1" onClick={() => handleConfirm(appt._id)}>
//                           Confirm
//                         </Button>
//                       )}
//                       {appt.status === "pending" && (
//                         <Button size="sm" variant="danger" onClick={() => handleCancel(appt._id)}>
//                           Cancel
//                         </Button>
//                       )}
//                       {appt.status === "confirmed" && <Badge bg="success">Confirmed</Badge>}
//                       {appt.status === "cancelled" && <Badge bg="secondary">Cancelled</Badge>}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="text-center text-muted">
//                     No appointments found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         )}
//       </Container>
//     </div>
//   );
// };



// import { useEffect, useState } from "react";
// import { Sidebar } from "./Sidebar";
// import axios from "axios";
// import "./index.css";
// import { toast } from "react-toastify";
// import { FaSearch } from "react-icons/fa";

// export const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [filteredAppointments, setFilteredAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Fetch appointments
//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem("doctorToken");
//       if (!token) {
//         toast.error("Doctor not logged in");
//         setLoading(false);
//         return;
//       }

//       const res = await axios.get(
//         "http://localhost:3005/doctor/appointments/pending",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setAppointments(res.data.appointments || []);
//       setFilteredAppointments(res.data.appointments || []);
//     } catch (err) {
//       console.error("Error fetching appointments:", err);
//       toast.error(err.response?.data?.message || "Failed to fetch appointments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   // Confirm appointment
//   const handleConfirm = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/confirm-appointment`, { id });
//       toast.success("Appointment confirmed & email sent!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to confirm appointment");
//     }
//   };

//   // Cancel appointment
//   const handleCancel = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/cancel/${id}`);
//       toast.success("Appointment cancelled!");
//       fetchAppointments();
//     } catch (err) {
//       toast.error("Failed to cancel appointment");
//     }
//   };

//   // Handle search
//   const handleSearch = (e) => {
//     const query = e.target.value.toLowerCase();
//     setSearchQuery(query);

//     const filtered = appointments.filter((appt) => {
//       const patientName = appt.user?.name?.toLowerCase() || "";
//       const date = appt.date ? new Date(appt.date).toLocaleDateString().toLowerCase() : "";
//       const time = appt.time?.toLowerCase() || "";
//       return patientName.includes(query) || date.includes(query) || time.includes(query);
//     });

//     setFilteredAppointments(filtered);
//   };

//   if (loading) {
//     return (
//       <div className="appointments-container">
//         <Sidebar />
//         <div className="appointments-content">
//           <div className="appointments-header">
//             <h2>Patient Appointments</h2>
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
//           <h2>Patient Appointments</h2>

//           {/* Search Bar */}
//           <div className="search-bar">
//             <FaSearch className="search-icon" />
//             <input
//               type="text"
//               placeholder="Search by patient, date or time"
//               value={searchQuery}
//               onChange={handleSearch}
//               className="search-input"
//             />
//           </div>
//         </div>

//         {filteredAppointments.length === 0 ? (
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
//                   <th>Age</th>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Payment</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredAppointments.map((appt, index) => (
//                   <tr key={appt._id}>
//                     <td className="row-number">{index + 1}</td>

//                     {/* Patient */}
//                     <td>
//                       <div className="profile-cell">
//                         <img
//                           src={appt.user?.profileImage || "/default-avatar.png"}
//                           alt={appt.user?.name}
//                           className="avatar"
//                           onError={(e) => (e.target.src = "/default-avatar.png")}
//                         />
//                         <span>{appt.user?.name || "Unknown"}</span>
//                       </div>
//                     </td>

//                     {/* Phone */}
//                     <td>{appt.user?.phone || "N/A"}</td>

//                     {/* Age */}
//                     <td>{appt.user?.age || "N/A"}</td>

//                     {/* Date */}
//                     <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>

//                     {/* Time */}
//                     <td>{appt.time || "N/A"}</td>

//                     {/* Payment */}
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           appt.paymentType === "Online" ? "status-confirmed" : "status-pending"
//                         }`}
//                       >
//                         {appt.paymentType || "Waiting"}
//                       </span>
//                     </td>

//                     {/* Status */}
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           appt.status === "confirmed"
//                             ? "status-confirmed"
//                             : appt.status === "cancelled"
//                             ? "status-cancelled"
//                             : "status-pending"
//                         }`}
//                       >
//                         {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
//                       </span>
//                     </td>

//                     {/* Action */}
//                     <td>
//                       {appt.status === "pending" && appt.paymentType && (
//                         <button
//                           onClick={() => handleConfirm(appt._id)}
//                           className="btn-action btn-confirm"
//                         >
//                           ✅
//                         </button>
//                       )}
//                       {appt.status === "pending" && (
//                         <button
//                           onClick={() => handleCancel(appt._id)}
//                           className="btn-action btn-cancel"
//                         >
//                           ❌
//                         </button>
//                       )}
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



// import { useEffect, useState } from "react";
// import { Sidebar } from "./Sidebar";
// import axios from "axios";
// import "./index.css";
// import { toast } from "react-toastify";
// import { FaSearch } from "react-icons/fa";
// import { RxCross2 } from "react-icons/rx";
// import { TiTick } from "react-icons/ti";


// export const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [filteredAppointments, setFilteredAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Fetch appointments
//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem("doctorToken");
//       if (!token) {
//         toast.error("Doctor not logged in");
//         setLoading(false);
//         return;
//       }

//       const res = await axios.get(
//         "http://localhost:3005/doctor/appointments/pending",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setAppointments(res.data.appointments || []);
//       setFilteredAppointments(res.data.appointments || []);
//     } catch (err) {
//       console.error("Error fetching appointments:", err);
//       toast.error(err.response?.data?.message || "Failed to fetch appointments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   // Confirm appointment
//   const handleConfirm = async (id) => {
//     try {
//       await axios.put(
//         `http://localhost:3005/book/confirm-appointment`,
//         { id }
//       );
//       toast.success("Appointment confirmed & email sent!");
//       fetchAppointments(); // refresh list
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to confirm appointment");
//     }
//   };

//   // Cancel appointment
//   const handleCancel = async (id) => {
//     try {
//       await axios.put(`http://localhost:3005/book/cancel/${id}`);
//       toast.success("Appointment cancelled!");
//       fetchAppointments(); // refresh list
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to cancel appointment");
//     }
//   };

//   // Handle search
//   const handleSearch = (e) => {
//     const query = e.target.value.toLowerCase();
//     setSearchQuery(query);

//     const filtered = appointments.filter((appt) => {
//       const patientName = appt.user?.name?.toLowerCase() || "";
//       const date = appt.date ? new Date(appt.date).toLocaleDateString().toLowerCase() : "";
//       const time = appt.time?.toLowerCase() || "";
//       return patientName.includes(query) || date.includes(query) || time.includes(query);
//     });

//     setFilteredAppointments(filtered);
//   };

//   if (loading) {
//     return (
//       <div className="appointments-container">
//         <Sidebar />
//         <div className="appointments-content">
//           <div className="appointments-header">
//             <h2>Patient Appointments</h2>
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
//           <h2>Patient Appointments</h2>

//           {/* Search Bar */}
//           <div className="search-bar">
//             <FaSearch className="search-icon" />
//             <input
//               type="text"
//               placeholder="Search by patient, date or time"
//               value={searchQuery}
//               onChange={handleSearch}
//               className="search-input"
//             />
//           </div>
//         </div>

//         {filteredAppointments.length === 0 ? (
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
//                   <th>Payment</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredAppointments.map((appt, index) => (
//                   <tr key={appt._id}>
//                     <td className="row-number">{index + 1}</td>

//                     {/* Patient */}
//                     <td>
//                       <div className="profile-cell">
//                         <img
//                           src={appt.user?.profileImage || "/default-avatar.png"}
//                           alt={appt.user?.name}
//                           className="avatar"
//                           onError={(e) => (e.target.src = "/default-avatar.png")}
//                         />
//                         <span>{appt.user?.name || "Unknown"}</span>
//                       </div>
//                     </td>

//                     {/* Phone */}
//                     <td>{appt.user?.phone || "N/A"}</td>

                   
              
//                     {/* Date */}
//                     <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>

//                     {/* Time */}
//                     <td>{appt.time || "N/A"}</td>

//                     {/* Payment */}
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           appt.paymentType === "Online" ? "status-confirmed" : "status-pending"
//                         }`}
//                       >
//                         {appt.paymentType || "Waiting"}
//                       </span>
//                     </td>

//                     {/* Status */}
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           appt.status === "confirmed"
//                             ? "status-confirmed"
//                             : appt.status === "cancelled"
//                             ? "status-cancelled"
//                             : "status-pending"
//                         }`}
//                       >
//                         {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
//                       </span>
//                     </td>

//                     {/* Action Buttons */}
//          <td className="action-buttons">
//   {appt.status === "pending" && appt.paymentType && (
//     <button onClick={() => handleConfirm(appt._id)} className="btn-action btn-confirm">
//       <TiTick />
//     </button>
//   )}
//   {appt.status === "pending" && (
//     <button onClick={() => handleCancel(appt._id)} className="btn-action btn-cancel">
//       <RxCross2  size={50} />
//     </button>
//   )}
// </td>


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





import { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import axios from "axios";
import "./index.css";
import { toast } from "react-toastify";
import { FaSearch } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { TiTick } from "react-icons/ti";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchStart,
  fetchUserSuccess,
  fetchFailure,
  addAppointment,
  deleteAppointment
} from "../../redux/appointmentSlice";

export const PatientAppointments = () => {
  const dispatch = useDispatch();
  const appointments = useSelector((state) => state.appointments.user);
  const loading = useSelector((state) => state.appointments.loading);

  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState({}); // Track action per appointment

  // Fetch appointments once
  const fetchAppointments = async () => {
    try {
      dispatch(fetchStart());

      const token = localStorage.getItem("doctorToken");
      if (!token) {
        toast.error("Doctor not logged in");
        dispatch(fetchFailure("Doctor not logged in"));
        return;
      }

      const res = await axios.get(
        "http://localhost:3005/doctor/appointments/pending",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      dispatch(fetchUserSuccess(res.data.appointments || []));
      setFilteredAppointments(res.data.appointments || []);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      dispatch(fetchFailure(err.response?.data?.message || "Failed to fetch appointments"));
      toast.error(err.response?.data?.message || "Failed to fetch appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Confirm appointment
  const handleConfirm = async (id) => {
    try {
      setActionLoading((prev) => ({ ...prev, [id]: true }));

      await axios.put(`http://localhost:3005/book/confirm-appointment`, { id });
      toast.success("Appointment confirmed & email sent!");

      // Update Redux and filteredAppointments
      const updatedAppt = appointments.find((appt) => appt._id === id);
      if (updatedAppt) {
        const newAppt = { ...updatedAppt, status: "confirmed" };
        dispatch(addAppointment(newAppt));

        setFilteredAppointments((prev) =>
          prev.map((appt) => (appt._id === id ? newAppt : appt))
        );
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to confirm appointment");
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  // Cancel appointment
const handleCancel = async (id) => {
  try {
    // Immediately remove the appointment from UI
    dispatch(deleteAppointment(id));
    setFilteredAppointments((prev) => prev.filter((appt) => appt._id !== id));
    setActionLoading((prev) => ({ ...prev, [id]: true }));

    // Call the API in the background
    await axios.put(`http://localhost:3005/book/cancel/${id}`);
    toast.success("Appointment cancelled!");
  } catch (err) {
    // If API fails, revert the UI change
    toast.error(err.response?.data?.message || "Failed to cancel appointment");
    fetchAppointments(); // re-fetch to sync UI
  } finally {
    setActionLoading((prev) => ({ ...prev, [id]: false }));
  }
};

  // Search appointments
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = appointments.filter((appt) => {
      const patientName = appt.user?.name?.toLowerCase() || "";
      const date = appt.date
        ? new Date(appt.date).toLocaleDateString().toLowerCase()
        : "";
      const time = appt.time?.toLowerCase() || "";
      return patientName.includes(query) || date.includes(query) || time.includes(query);
    });

    setFilteredAppointments(filtered);
  };

  if (loading) {
    return (
      <div className="appointments-container">
        <Sidebar />
        <div className="appointments-content">
          <div className="appointments-header">
            <h2>Patient Appointments</h2>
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
          <h2>Patient Appointments</h2>
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by patient, date or time"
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
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appt, index) => (
                  <tr key={appt._id}>
                    <td className="row-number">{index + 1}</td>
                    <td>
                      <div className="profile-cell">
                        <img
                          src={appt.user?.profileImage || "/default-avatar.png"}
                          alt={appt.user?.name}
                          className="avatar"
                          onError={(e) => (e.target.src = "/default-avatar.png")}
                        />
                        <span>{appt.user?.name || "Unknown"}</span>
                      </div>
                    </td>
                    <td>{appt.user?.phone || "N/A"}</td>
                    <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>
                    <td>{appt.time || "N/A"}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          appt.paymentType === "Online" ? "status-confirmed" : "status-pending"
                        }`}
                      >
                        {appt.paymentType || "Waiting"}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          appt.status === "confirmed"
                            ? "status-confirmed"
                            : appt.status === "cancelled"
                            ? "status-cancelled"
                            : "status-pending"
                        }`}
                      >
                        {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                      </span>
                    </td>
                    <td className="action-buttons">
                      {appt.status === "pending" && appt.paymentType && (
                        <button
                          onClick={() => handleConfirm(appt._id)}
                          className="btn-action btn-confirm"
                          disabled={actionLoading[appt._id]}
                        >
                          <TiTick />
                        </button>
                      )}
                      {appt.status === "pending" && (
                        <button
                          onClick={() => handleCancel(appt._id)}
                          className="btn-action btn-cancel"
                          disabled={actionLoading[appt._id]}
                        >
                          <RxCross2 size={50} />
                        </button>
                      )}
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
