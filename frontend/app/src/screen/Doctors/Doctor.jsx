// import { Container, Row, Col } from "react-bootstrap";
// import { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { filterBySpeciality } from "../../redux/doctorSlice";
// import { useParams, useNavigate } from "react-router-dom";
// import { specialityData } from "../../assets";
// import { Link } from "react-router-dom";

// export const Doctor = () => {
//   const doctorSpecialities = specialityData.map((item) => item.speciality);

//   const { speciality } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const doctors = useSelector((state) => state.doctors.filteredDoctor);

//   // ✅ Update doctor list on URL change
//   useEffect(() => {
//     if (speciality) {
//       dispatch(filterBySpeciality(speciality));
//     } else {
//       dispatch(filterBySpeciality("")); // Show all
//     }
//   }, [speciality, dispatch]);

//   return (
//     <Container className="mt-4">
//       <Row>
//         <Col md={12}>
//           <p className="fs-6 text-gray-600">
//             Browse through the doctors specialist.
//           </p>
//         </Col>
//       </Row>

//       <Row className="mt-4">
//         {/* ✅ Sidebar - Specialities */}
//         <Col md={3}>
//           <div className="flex flex-col gap-2">
          
//             {/* Speciality Buttons */}
//             {doctorSpecialities.map((spec, index) => (
//               <p
//                 key={index}
//                 onClick={() => navigate(`/doctors/${spec}`)}
//                 className="border border-gray-400 rounded bg-white text-gray-600 px-4 py-2 text-sm cursor-pointer transition-all"
//               >
//                 {spec}
//               </p>
//             ))}
//           </div>
//         </Col>

//       <Col md={9}>
//   <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//     {doctors.map((item, index) => (
//       <Link
//        to={`/appointment/${item._id}`} 
//         key={index}
//         style={{ textDecoration: "none", color: "inherit" }}
//       >
//         <div className="border-[1px] border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300 w-full shadow-sm bg-white">
//           <img
//             className="w-full h-52 object-cover hover:scale-105 transition-transform bg-[#EAEFFF] duration-500"
//             src={item.image}
//             alt={item.name}
//           />

//           <div className="p-3">
//             <div className="flex items-center gap-2 text-sm text-green-500 mb-1 justify-center">
//               <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
//               <p>Available</p>
//             </div>
//             <p className="text-gray-900 text-base font-medium text-center">
//               {item.name}
//             </p>
//             <p className="text-gray-600 text-sm text-center">
//               {item.speciality}
//             </p>
//           </div>
//         </div>
//       </Link>
//     ))}
//   </div>
// </Col>

//       </Row>
//     </Container>
//   );
// };



// import { Container, Row, Col } from "react-bootstrap";
// import { useEffect, useState } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import axios from "axios";
// import { specialityData } from "../../assets";

// export const Doctor = () => {
//   const { speciality } = useParams();
//   const navigate = useNavigate();

//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Sidebar specialities from assets
//   const doctorSpecialities = specialityData.map((item) => item.speciality);

// useEffect(() => {
//   const fetchDoctors = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const token = localStorage.getItem("token");

//       const res = await axios.get("http://localhost:3005/doctor/all-doctors", {
//         headers: token ? { Authorization: `Bearer ${token}` } : {}
//       });

//       let allDoctors = res.data;

//       if (speciality && typeof speciality === "string") {
//         const decodedSpec = decodeURIComponent(speciality).toLowerCase().trim();
//         allDoctors = allDoctors.filter(
//           (doc) => doc.speciality.toLowerCase().trim() === decodedSpec
//         );
//       }

//       setDoctors(allDoctors);
//     } catch (err) {
//       console.error("Error fetching doctors:", err.response || err.message);
//       setError("Something went wrong while fetching doctors.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchDoctors();
// }, [speciality]);

//   return (
//     <Container className="mt-4">
//       <Row>
//         <Col md={12}>
//           <p className="fs-6 text-gray-600">
//             Browse through the doctors specialist.
//           </p>
//         </Col>
//       </Row>

//       <Row className="mt-4">
//         {/* Sidebar - Specialities */}
//         <Col md={3}>
//           <div className="flex flex-col gap-2">
//             {doctorSpecialities.map((spec, index) => (
//               <p
//                 key={index}
//                 onClick={() => navigate(`/doctors/${encodeURIComponent(spec)}`)}
//                 className={`border border-gray-400 rounded px-4 py-2 text-sm cursor-pointer transition-all ${
//                   decodeURIComponent(speciality).toLowerCase().trim() === spec.toLowerCase().trim()
//                     ? "bg-blue-100 text-blue-700"
//                     : "bg-white text-gray-600 hover:bg-gray-100"
//                 }`}
//               >
//                 {spec}
//               </p>
//             ))}
//           </div>
//         </Col>

//         {/* Doctors List */}
//         <Col md={9}>
//           {loading ? (
//             <p>Loading doctors...</p>
//           ) : error ? (
//             <p className="text-red-500">{error}</p>
//           ) : doctors.length === 0 ? (
//             <p>No doctors found for this speciality.</p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//               {doctors.map((item) => (
//                 <Link
//                   to={`/appointment/${item._id}`}
//                   key={item._id}
//                   style={{ textDecoration: "none", color: "inherit" }}
//                 >
//                   <div className="border-[1px] border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300 w-full shadow-sm bg-white">
//                     <img
//                       className="w-full h-52 object-cover hover:scale-105 transition-transform bg-[#EAEFFF] duration-500"
//                       src={item.image || "/placeholder.png"}
//                       alt={item.name}
//                     />

//                     <div className="p-3">
//                       <div className="flex items-center gap-2 text-sm text-green-500 mb-1 justify-center">
//                         <span
//                           className={`w-2 h-2 rounded-full inline-block ${
//                             item.available ? "bg-green-500" : "bg-red-500"
//                           }`}
//                         ></span>
//                         <p>{item.available ? "Available" : "Not Available"}</p>
//                       </div>
//                       <p className="text-gray-900 text-base font-medium text-center">
//                         {item.name}
//                       </p>
//                       <p className="text-gray-600 text-sm text-center">
//                         {item.speciality}
//                       </p>
                      
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </Col>
//       </Row>
//     </Container>
//   );
// };




import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { specialityData } from "../../assets";
import "./index.css"; // Custom styles

export const Doctor = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const doctorSpecialities = specialityData.map((item) => item.speciality);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3005/doctor/all-doctors", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        let allDoctors = res.data;

        if (speciality && typeof speciality === "string") {
          const decodedSpec = decodeURIComponent(speciality).toLowerCase().trim();
          allDoctors = allDoctors.filter(
            (doc) => doc.speciality.toLowerCase().trim() === decodedSpec
          );
        }

        setDoctors(allDoctors);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setError("Unable to load doctors.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [speciality]);

  const activeSpec = speciality
    ? decodeURIComponent(speciality).toLowerCase().trim()
    : "";

  return (
    <Container className="mt-5">
      <Row>
        <Col md={12}>
          <h2 className="text-center text-gray-800 mb-3">Find Your Doctor</h2>
          <p className="text-center text-muted mb-4">
            Browse through doctors by their specialty
          </p>
        </Col>
      </Row>

      <Row className="mt-4">
        {/* Sidebar - Specialities */}
        <Col md={3}>
          <div className="specialities-sidebar p-4 bg-white rounded-xl shadow-sm border">
            <h5 className="mb-4 text-primary fw-bold">Specialties</h5>
            {doctorSpecialities.map((spec, index) => (
              <button
                key={index}
                onClick={() => navigate(`/doctors/${encodeURIComponent(spec)}`)}
                className={`w-full text-left px-3 py-2 mb-2 rounded-lg transition-all duration-200
                  ${
                    activeSpec === spec.toLowerCase().trim()
                      ? "bg-indigo-600 text-white"
                      : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                  }
                `}
              >
                {spec}
              </button>
            ))}
          </div>
        </Col>

        {/* Doctors List */}
        <Col md={9}>
          {loading ? (
            <p className="text-center mt-5 text-secondary">Loading doctors...</p>
          ) : error ? (
            <p className="text-center text-danger mt-5">{error}</p>
          ) : doctors.length === 0 ? (
            <p className="text-center mt-5 text-muted">No doctors found for this specialty.</p>
          ) : (
            <Row className="g-4">
              {doctors.map((item) => (
                <Col key={item._id} sm={12} md={6} lg={4}>
                  <Link to={`/appointment/${item._id}`} style={{ textDecoration: "none" }}>
                    <div className="doctor-card bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-300">
                      {/* Image with Background Color */}
                      <div className="image-container position-relative">
                        <img
                          src={item.image || "/placeholder.png"}
                          alt={item.name}
                          className="doctor-image"
                          onError={(e) => {
                            e.target.src = "/placeholder.png";
                          }}
                        />
                        {/* Availability Badge */}
                        <span
                          className={`availability-badge position-absolute top-2 start-2 d-flex align-items-center gap-1 bg-white px-2 py-1 rounded-full shadow-sm`}
                        >
                          <span
                            className={`dot ${
                              item.available ? "bg-green-500" : "bg-red-500"
                            }`}
                          ></span>
                          <span className={`text-xs font-medium ${item.available ? "text-green-700" : "text-red-700"}`}>
                            {item.available ? "Available" : "Not Available"}
                          </span>
                        </span>
                      </div>

                      {/* Doctor Info */}
                      <div className="p-4 text-center">
                        <h6 className="fw-semibold text-gray-800">{item.name}</h6>
                        <p className="text-primary mb-1">{item.speciality}</p>
                       
                        
                      </div>
                    </div>
                  </Link>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
};