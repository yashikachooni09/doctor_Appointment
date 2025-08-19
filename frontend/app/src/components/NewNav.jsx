// import { Nav, Navbar, Container, Dropdown } from "react-bootstrap";
// import { assets } from "../assets";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import "./index.css"

// export const AppNavbar = () => {
//   const [user, setUser] = useState(null);
//   const [expanded, setExpanded] = useState(false); // ✅ navbar state
//   const location = useLocation();
//   const navigate = useNavigate();

// useEffect(() => {
//   const token = localStorage.getItem("token");
//   if (!token) return setUser(null);

//   axios
//     .get("http://localhost:3005/profile", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//     .then((res) => {
//       setUser(res.data);
//     })
//     .catch(() => setUser(null));
// }, [localStorage.getItem("token")]); // token change hote hi reload


//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLogin");
//     setUser(null);
//     navigate("/");
//   };

//   return (
//     <>
//       <Navbar expand="lg" expanded={expanded} onToggle={setExpanded} className="py-3 shadow-sm">
//         <Container>
//           <Navbar.Brand as={Link} to="/">
//             <img src={assets.logo} alt="Logo" style={{ height: "40px" }} />
//           </Navbar.Brand>

//           <Navbar.Toggle aria-controls="main-navbar" />

//           <Navbar.Collapse id="main-navbar">
//             <Nav className="me-auto mx-auto text-center">
//               <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>
//                 HOME
//               </Nav.Link>
//               <Nav.Link as={Link} to="/doctors" onClick={() => setExpanded(false)}>
//                 ALL DOCTORS
//               </Nav.Link>
//               <Nav.Link as={Link} to="/about" onClick={() => setExpanded(false)}>
//                 ABOUT
//               </Nav.Link>
//               <Nav.Link as={Link} to="/contact" onClick={() => setExpanded(false)}>
//                 CONTACT
//               </Nav.Link>
//             </Nav>

//             <Nav className="ms-lg-3 mt-3 mt-lg-0">
//               {user ? (
//                 <Dropdown align="end">
//                   <Dropdown.Toggle variant="light" className="border-0 bg-transparent">
//                     <img
//                       src={user?.profileImage || assets.user_icon}
//                       alt="User"
//                       style={{ height: "40px", width: "40px", borderRadius: "50%" }}
//                     />
//                   </Dropdown.Toggle>

//                   <Dropdown.Menu>
//                     <Dropdown.Item onClick={() => navigate("/my-profile")}>My Profile</Dropdown.Item>
//                     <Dropdown.Item onClick={() => navigate("/appointment")}>My Appointments</Dropdown.Item>
//                     <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
//                   </Dropdown.Menu>
//                 </Dropdown>
//               ) : (
//                 <button className="btn custom-btn"  onClick={() => navigate("/register")}>
//                   Create account
//                 </button>
//               )}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
    
//     </>
//   );
// };


import { Nav, Navbar, Container, Dropdown } from "react-bootstrap";
import { assets } from "../assets";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css"

export const AppNavbar = () => {
  const [user, setUser] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setUser(null);

    axios
      .get("http://localhost:3005/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => setUser(null));
  }, [localStorage.getItem("token")]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLogin");
    setUser(null);
    navigate("/");
  };

  return (
    <Navbar expand="lg" expanded={expanded} onToggle={setExpanded} className="py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img src={assets.logo} alt="Logo" style={{ height: "40px" }} />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto mx-auto text-center">
            <Nav.Link as={NavLink} to="/" onClick={() => setExpanded(false)}
              className={({ isActive }) => isActive ? "nav-active" : ""}>
              HOME
            </Nav.Link>
            <Nav.Link as={NavLink} to="/all-doctors" onClick={() => setExpanded(false)}
              className={({ isActive }) => isActive ? "nav-active" : ""}>
              ALL DOCTORS
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" onClick={() => setExpanded(false)}
              className={({ isActive }) => isActive ? "nav-active" : ""}>
              ABOUT
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" onClick={() => setExpanded(false)}
              className={({ isActive }) => isActive ? "nav-active" : ""}>
              CONTACT
            </Nav.Link>
          </Nav>

          <Nav className="ms-lg-3 mt-3 mt-lg-0">
            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" className="border-0 bg-transparent">
                  <img
                    src={user?.profileImage || assets.user_icon}
                    alt="User"
                    style={{ height: "40px", width: "40px", borderRadius: "50%" }}
                  />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {user.role === "admin" ? (
                    <>
                      <Dropdown.Item onClick={() => navigate("/admin-dashboard")}>
                        Admin Dashboard
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/manage-users")}>
                        Manage Users
                      </Dropdown.Item>
                    </>
                  ) : (
                    <>
                      <Dropdown.Item onClick={() => navigate("/my-profile")}>
                        My Profile
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/appointment")}>
                        My Appointments
                      </Dropdown.Item>
                    </>
                  )}
                  <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <Dropdown align="end">
                <Dropdown.Toggle className="btn custom-btn">
                  Create account
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => navigate("/user/login")}>User Login</Dropdown.Item>
                  <Dropdown.Item onClick={() => navigate("/admin/login")}>Admin Login</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
