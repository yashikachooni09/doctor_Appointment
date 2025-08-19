// import {
//   FaUserMd,
//   FaCalendarCheck,
//   FaSignOutAlt,
//   FaPlusCircle,
//   FaList,
// } from "react-icons/fa";
// import { Container, Row, Col, Card } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import "./index.css"; // Optional if you use custom sidebar
// import { Sidebar } from "./Sidebar"; // ✅ Make sure this exists
// import { TodayAppointments } from "./TodayAppointments";

// export const Dashboard = () => {
//   const [total, setTotal] = useState(0);
//   const [appointmentTotal, setAppointmentTotal] = useState(0);

//   useEffect(() => {
//     const fetchAppointmentCount = async () => {
//       try {
//         const res = await axios.get("http://localhost:3005/book/total-appointments");
//         setAppointmentTotal(res.data.total || 0);
//       } catch (err) {
//         console.error("Error fetching appointment count", err);
//       }
//     };
//     fetchAppointmentCount();
//   }, []);

//   useEffect(() => {
//     const getData = async () => {
//       try {
//         const res = await axios.get("http://localhost:3005/admin/total-doctor");
//         setTotal(res.data?.total || 0);
//       } catch (error) {
//         console.error("Error fetching doctors", error);
//       }
//     };
//     getData();
//   }, []);

//   return (
//     <>
//     <div className="dashboard-container" style={{ display: "flex", minHeight: "100vh" }}>
      
//       {/* ✅ Sidebar Component */}
//       <Sidebar />

//       {/* ✅ Main Content */}
//       <div style={{ flex: 1, backgroundColor: "#f8f9fa", padding: "30px" }}>
//         <Container fluid>
//           <Row>
//             <Col>
//               <h2 className="dashboard-heading">Welcome Admin</h2>
//               <p className="text-muted">Overview of the system</p>
//             </Col>
//           </Row>

//           <Row className="mt-4">
//             <Col md={4}>
//               <Card style={{
//                 backgroundColor: "#e3f2fd",
//                 borderLeft: "5px solid #2196f3",
//                 borderRadius: "10px",
//                 boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//               }}>
//                 <Card.Body>
//                   <FaUserMd size={30} color="#2196f3" />
//                   <h4 className="mt-2">{total}</h4>
//                   <p className="text-muted">Total Doctors</p>
//                 </Card.Body>
//               </Card>
//             </Col>

//             <Col md={4}>
//               <Card style={{
//                 backgroundColor: "#fff3e0",
//                 borderLeft: "5px solid #ff9800",
//                 borderRadius: "10px",
//                 boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//               }}>
//                 <Card.Body>
//                   <FaCalendarCheck size={30} color="#ff9800" />
//                   <h4 className="mt-2">{appointmentTotal}</h4>
//                   <p className="text-muted">Total Appointments</p>
//                 </Card.Body>
//               </Card>
//             </Col>

//             <Col md={4}>
//               <Card style={{
//                 backgroundColor: "#fce4ec",
//                 borderLeft: "5px solid #e91e63",
//                 borderRadius: "10px",
//                 boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//               }}>
//                 <Card.Body>
//                   <FaList size={30} color="#e91e63" />
//                   <h4 className="mt-2">5</h4>
//                   <p className="text-muted">Pending Approvals</p>
//                 </Card.Body>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//            <TodayAppointments/>

//       </div>

//     </div>
//     </>
//   );
// };


import {
  FaUserMd,
  FaCalendarCheck,
  FaList,
} from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "./index.css";
import { Sidebar } from "./Sidebar";
import { TodayAppointments } from "./TodayAppointments";

export const Dashboard = () => {
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [pendingCount] = useState(5);

  useEffect(() => {
    const fetchAppointmentCount = async () => {
      try {
        const res = await axios.get("http://localhost:3005/book/total-appointments");
        setTotalAppointments(res.data.total || 0);
      } catch (err) {
        console.error("Error fetching appointment count", err);
      }
    };
    fetchAppointmentCount();
  }, []);

  useEffect(() => {
    const fetchDoctorCount = async () => {
      try {
        const res = await axios.get("http://localhost:3005/admin/total-doctor");
        setTotalDoctors(res.data?.total || 0);
      } catch (error) {
        console.error("Error fetching doctors", error);
      }
    };
    fetchDoctorCount();
  }, []);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="dashboard-content">
        <Container fluid>
          {/* Header */}
          <Row className="mb-4">
            <Col>
              <h1 className="dashboard-title">Admin Dashboard</h1>
              <p className="dashboard-subtitle">Monitor and manage clinic operations efficiently</p>
            </Col>
          </Row>

          {/* Stats Cards - Single Row */}
          <Row className="g-4 mb-5">
            <Col md={4}>
              <Link to="/doctors" className="card-link">
                <div className="stat-card stat-doctors">
                  <FaUserMd size={28} />
                  <div className="stat-info">
                    <h3>{totalDoctors}</h3>
                    <p>Total Doctors</p>
                  </div>
                </div>
              </Link>
            </Col>

            <Col md={4}>
              <Link to="/appointments" className="card-link">
                <div className="stat-card stat-appointments">
                  <FaCalendarCheck size={28} />
                  <div className="stat-info">
                    <h3>{totalAppointments}</h3>
                    <p>Total Appointments</p>
                  </div>
                </div>
              </Link>
            </Col>

            <Col md={4}>
              <Link to="/appointments/pending" className="card-link">
                <div className="stat-card stat-pending">
                  <FaList size={28} />
                  <div className="stat-info">
                    <h3>{pendingCount}</h3>
                    <p>Pending Approvals</p>
                  </div>
                </div>
              </Link>
            </Col>
          </Row>

          {/* Today's Appointments */}
          <Row>
            <Col>
              <h4 className="section-heading">Today's Appointments</h4>
              <TodayAppointments />
            </Col>
          </Row>
        </Container>
      </main>
    </div>
  );
};