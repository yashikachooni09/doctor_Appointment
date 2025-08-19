// // import { Navbar, Container, Dropdown } from "react-bootstrap";
// // import { assets } from "../../assets";
// // import { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import "./index.css";

// // export const DocNavbar = () => {
// //   const [user, setUser] = useState(null);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const token = localStorage.getItem("token");
// //     if (!token) return setUser(null);

// //     axios
// //       .get("http://localhost:3005/profile", {
// //         headers: { Authorization: `Bearer ${token}` },
// //       })
// //       .then((res) => setUser(res.data))
// //       .catch(() => setUser(null));
// //   }, [localStorage.getItem("token")]);

// //   const handleLogout = () => {
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("isLogin");
// //     setUser(null);
// //     navigate("/");
// //   };

// //   return (
// //     <Navbar expand="lg" className="py-3 shadow-sm">
// //       <Container className="d-flex justify-content-between align-items-center">
// //         {/* Logo */}
// //         <Navbar.Brand>
// //           <img src={assets.logo} alt="Logo" style={{ height: "40px" }} />
// //         </Navbar.Brand>

// //         {/* Optional Admin/Doctor text */}
// //         <div className="fw-bold">Admin Navbar</div>

// //         {/* Profile Dropdown */}
// //         {user && (
// //           <Dropdown align="end">
// //             <Dropdown.Toggle variant="light" className="border-0 bg-transparent">
// //               <img
// //                 src={user?.profileImage || assets.user_icon}
// //                 alt="User"
// //                 style={{ height: "40px", width: "40px", borderRadius: "50%" }}
// //               />
// //             </Dropdown.Toggle>

// //             <Dropdown.Menu>
// //               {user.role === "admin" ? (
// //                 <>
// //                   <Dropdown.Item onClick={() => navigate("/admin/dashboard")}>
// //                     Admin Dashboard
// //                   </Dropdown.Item>
// //                   <Dropdown.Item onClick={() => navigate("/manage-users")}>
// //                     Manage Users
// //                   </Dropdown.Item>
// //                 </>
// //               ) : (
// //                 <>
                  
// //                 </>
// //               )}
              
// //             </Dropdown.Menu>
// //           </Dropdown>
// //         )}
// //       </Container>
// //     </Navbar>
// //   );
// // };



// import { Navbar, Container, Dropdown, Nav } from "react-bootstrap";
// import { assets } from "../../assets";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./index.css";

// export const DocNavbar = () => {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   // Fetch user profile on mount
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return setUser(null);

//     axios
//       .get("http://localhost:3005/profile", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => setUser(res.data))
//       .catch(() => setUser(null));
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLogin");
//     setUser(null);
//     navigate("/");
//   };

//   // Role-based links
//   const renderLinks = () => {
//     if (!user) return null;

//     switch (user.role) {
//       case "admin":
//         return (
//           <>
//             <Dropdown.Item onClick={() => navigate("/admin/dashboard")}>
//               Dashboard
//             </Dropdown.Item>
//             <Dropdown.Item onClick={() => navigate("/manage-users")}>
//               Manage Users
//             </Dropdown.Item>
//           </>
//         );
//       case "doctor":
//         return (
//           <>
//             <Dropdown.Item onClick={() => navigate("/doctor/dashboard")}>
//               Dashboard
//             </Dropdown.Item>
//             <Dropdown.Item onClick={() => navigate("/appointments")}>
//               Appointments
//             </Dropdown.Item>
//           </>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <Navbar expand="lg" className="py-3 shadow-sm bg-light">
//       <Container className="d-flex justify-content-between align-items-center">
//         {/* Logo */}
//         <Navbar.Brand onClick={() => navigate("/")}>
//           <img src={assets.logo} alt="Logo" style={{ height: "40px" }} />
//         </Navbar.Brand>

//         {/* Navbar Links (optional) */}
//         <Nav className="me-auto">
//           {user?.role === "doctor" && <Nav.Link onClick={() => navigate("/appointments")}>Appointments</Nav.Link>}
//           {user?.role === "admin" && <Nav.Link onClick={() => navigate("/manage-users")}>Users</Nav.Link>}
//         </Nav>

//         {/* Profile Dropdown */}
//         {user ? (
//           <Dropdown align="end">
//             <Dropdown.Toggle variant="light" className="border-0 bg-transparent">
//               <img
//                 src={user.profileImage || assets.user_icon}
//                 alt="User"
//                 style={{ height: "40px", width: "40px", borderRadius: "50%" }}
//               />
//             </Dropdown.Toggle>

//             <Dropdown.Menu>
//               {renderLinks()}
//               <Dropdown.Divider />
//               <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
//             </Dropdown.Menu>
//           </Dropdown>
//         ) : (
//           <div>
//             <button className="btn btn-primary me-2" onClick={() => navigate("/login")}>Login</button>
//             <button className="btn btn-outline-primary" onClick={() => navigate("/signup")}>Sign Up</button>
//           </div>
//         )}
//       </Container>
//     </Navbar>
//   );
// };




import { Navbar, Container, Dropdown, Nav } from "react-bootstrap";
import { assets } from "../../assets";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

export const DocNavbar = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch doctor profile on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:3005/doctor/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
  console.log("Doctor profile response:", res.data);
  setDoctor(res.data.doctor || res.data);   // ⬅️ yahan bhi same karo
})

      .catch((err) => {
        console.error("Profile fetch error:", err);
        setDoctor(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLogin");
    setDoctor(null);
    navigate("/doctor/login");
  };

  return (
    <Navbar expand="lg" className="py-3 shadow-sm bg-light">
      <Container className="d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Navbar.Brand onClick={() => navigate("/doctor/dashboard")} style={{ cursor: "pointer" }}>
          <img src={assets.logo} alt="Logo" style={{ height: "40px" }} />
        </Navbar.Brand>

        {/* Navigation Links */}
        {/* <Nav className="me-auto">
          <Nav.Link onClick={() => navigate("/doctor/dashboard")}>Dashboard</Nav.Link>
          <Nav.Link onClick={() => navigate("/doctor/appointments")}>Appointments</Nav.Link>
          <Nav.Link onClick={() => navigate("/doctor/profile")}>Profile</Nav.Link>
        </Nav> */}
        <h3>Doctor Dashboard</h3>

        {/* Doctor Profile Dropdown / Placeholder */}
        {loading ? (
          <div style={{ width: "45px", height: "45px" }}>Loading...</div>
        ) : doctor ? (
          <Dropdown align="end">
            <Dropdown.Toggle variant="light" className="border-0 bg-transparent">
              <img
                src={doctor.image || assets.user_icon}
                alt={doctor.name}
                style={{
                  height: "45px",
                  width: "45px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Header>{doctor.name}</Dropdown.Header>
              <Dropdown.Item onClick={() => navigate("/doctor/profile")}>
                My Profile
              </Dropdown.Item>
              <Dropdown.Item onClick={() => navigate("/doctor/appointments")}>
                My Appointments
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <div style={{ width: "45px", height: "45px" }}></div>
        )}
      </Container>
    </Navbar>
  );
};
