// // import { useState } from "react";
// // import { Sidebar } from "./Sidebar";

// // export const DocProfile = () => {
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     degree: "",
// //     experience: "",
// //     password: "",
// //     phoneNumber: "",
// //     fees: "",
// //     address: "",
// //     aboutDoctor: "",
// //   });

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     alert("Form submitted!\n\n" + JSON.stringify(formData, null, 2));
// //   };

// //   return (
// //     <div style={{ display: "flex", minHeight: "100vh", background: "#f7f9fc" }}>
// //       <Sidebar />
// //       <main
// //         className="container my-5"
// //         style={{
// //           maxWidth: "1100px",
// //           background: "#fff",
// //           padding: "2rem 3rem",
// //           borderRadius: "15px",
// //           boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
// //           marginLeft: "2rem",
// //           fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
// //           fontSize: "15px",
// //           color: "#333",
// //         }}
// //       >
// //         <h2
// //           className="mb-5"
// //           style={{
// //             color: "#4a5af9",
// //             fontWeight: "800",
// //             fontSize: "1.8rem",
// //             letterSpacing: "1.2px",
// //             textAlign: "center",
// //             marginBottom: "3rem",
// //           }}
// //         >
// //           Edit Doctor Profile
// //         </h2>

// //         <form onSubmit={handleSubmit} noValidate>
// //           <div
// //             style={{
// //               display: "grid",
// //               gridTemplateColumns: "1fr 1fr",
// //               gap: "2rem 2.5rem",
// //               alignItems: "start",
// //             }}
// //           >
// //             {/* Left Column */}
// //             <div>
// //               <label
// //                 htmlFor="name"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Full Name
// //               </label>
// //               <input
// //                 type="text"
// //                 id="name"
// //                 name="name"
// //                 value={formData.name}
// //                 onChange={handleChange}
// //                 required
// //                 placeholder="Enter full name"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="email"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Email (cannot change)
// //               </label>
// //               <input
// //                 type="email"
// //                 id="email"
// //                 name="email"
// //                 value={formData.email}
// //                 readOnly
// //                 placeholder="Email will be shown here"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ddd",
// //                   backgroundColor: "#f0f0f5",
// //                   color: "#555",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="degree"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Degree
// //               </label>
// //               <input
// //                 type="text"
// //                 id="degree"
// //                 name="degree"
// //                 value={formData.degree}
// //                 onChange={handleChange}
// //                 placeholder="E.g., MBBS, MD"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="experience"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Experience
// //               </label>
// //               <input
// //                 type="text"
// //                 id="experience"
// //                 name="experience"
// //                 value={formData.experience}
// //                 onChange={handleChange}
// //                 placeholder="E.g., 4 years"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="password"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Password{" "}
// //                 <small style={{ fontWeight: "400", color: "#666" }}>
// //                   (leave blank to keep current)
// //                 </small>
// //               </label>
// //               <input
// //                 type="password"
// //                 id="password"
// //                 name="password"
// //                 value={formData.password}
// //                 onChange={handleChange}
// //                 placeholder="Enter new password if you want to change"
// //                 autoComplete="new-password"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="phoneNumber"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Phone Number
// //               </label>
// //               <input
// //                 type="tel"
// //                 id="phoneNumber"
// //                 name="phoneNumber"
// //                 value={formData.phoneNumber}
// //                 onChange={handleChange}
// //                 placeholder="E.g., +91 1234567890"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="fees"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Consultation Fees (₹)
// //               </label>
// //               <input
// //                 type="number"
// //                 id="fees"
// //                 name="fees"
// //                 value={formData.fees}
// //                 onChange={handleChange}
// //                 min="0"
// //                 placeholder="Enter fees in INR"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="address"
// //                 style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //               >
// //                 Address
// //               </label>
// //               <input
// //                 type="text"
// //                 id="address"
// //                 name="address"
// //                 value={formData.address}
// //                 onChange={handleChange}
// //                 placeholder="Full address"
// //                 style={{
// //                   width: "100%",
// //                   padding: "8px 10px",
// //                   fontSize: "14px",
// //                   borderRadius: "8px",
// //                   border: "1.8px solid #ccc",
// //                   outlineColor: "#4a5af9",
// //                 }}
// //               />
// //             </div>
// //           </div>

// //           <div style={{ marginTop: "2.5rem" }}>
// //             <label
// //               htmlFor="aboutDoctor"
// //               style={{ fontWeight: "700", display: "block", marginBottom: "0.5rem" }}
// //             >
// //               About Doctor
// //             </label>
// //             <textarea
// //               id="aboutDoctor"
// //               name="aboutDoctor"
// //               value={formData.aboutDoctor}
// //               onChange={handleChange}
// //               rows={5}
// //               placeholder="Write a short bio or description"
// //               style={{
// //                 width: "100%",
// //                 padding: "10px 14px",
// //                 fontSize: "14px",
// //                 borderRadius: "10px",
// //                 border: "1.8px solid #ccc",
// //                 outlineColor: "#4a5af9",
// //                 resize: "vertical",
// //                 minHeight: "120px",
// //                 lineHeight: "1.4",
// //                 color: "#333",
// //                 fontWeight: "500",
// //               }}
// //             />
// //           </div>

// //           <button
// //             type="submit"
// //             style={{
// //               marginTop: "3rem",
// //               width: "30%",
// //               height:"50px",
// //               padding: "14px 0",
// //               backgroundColor: "#4a5af9",
// //               color: "#fff",
// //               fontSize: "1rem",
// //               fontWeight: "700",
// //               border: "none",
// //               borderRadius: "12px",
// //               cursor: "pointer",
// //               letterSpacing: "1.2px",
// //               boxShadow: "0 6px 12px rgba(74, 90, 249, 0.6)",
// //               transition: "background-color 0.3s ease",
// //             }}
// //             onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#3b48d7")}
// //             onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4a5af9")}
// //           >
// //             Update Profile
// //           </button>
// //         </form>
// //       </main>
// //     </div>
// //   );
// // };


// // DocProfile.jsx

// import { useState, useEffect } from "react";
// import axios from "axios";
// import { Sidebar } from "./Sidebar";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export const DocProfile = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     degree: "",
//     experience: "",
//     password: "",
//     phoneNumber: "",
//     fees: "",
//     address: "",
//     about: "",
//   });

//   const [loading, setLoading] = useState(true);

//   const token = localStorage.getItem("doctorToken");
//   axios.defaults.baseURL = "http://localhost:3005";

//   // Fetch doctor profile
//   useEffect(() => {
//     const fetchDoctor = async () => {
//       try {
//         if (!token) throw new Error("No token found");
//         const payload = JSON.parse(atob(token.split(".")[1]));
//         const doctorId = payload._id;

//         const response = await axios.get(`/doctor/${doctorId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const doctor = response.data.doctor;
//         console.log("Doctor data from API:", doctor);

//         setFormData({
//           name: doctor.name || "",
//           email: doctor.email || "",
//           degree: doctor.degree || "",
//           experience: doctor.experience || "",
//           password: "",
//           phoneNumber: doctor.phoneNumber || "",
//           fees: doctor.fees || "",
//           address: doctor.address || "",
//           about: doctor.about || "",
//         });

//         setLoading(false);
//       } catch (error) {
//         console.error("Failed to fetch doctor data:", error);
//         toast.error("Failed to load profile");
//         setLoading(false);
//       }
//     };

//     fetchDoctor();
//   }, [token]);

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (!token) throw new Error("No token found");
//       const payload = JSON.parse(atob(token.split(".")[1]));
//       const doctorId = payload._id;

//       const dataToSend = { ...formData };
//       if (!dataToSend.password || dataToSend.password.trim() === "") {
//         delete dataToSend.password;
//       }

//       const response = await axios.put(`/doctor/${doctorId}`, dataToSend, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success(response.data.message || "Profile updated successfully!");
//       setFormData((prev) => ({ ...prev, password: "" })); // Clear password field
//     } catch (error) {
//       console.error("Failed to update doctor:", error);
//       toast.error(error.response?.data?.message || "Failed to update profile");
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", background: "#f7f9fc" }}>
//       <Sidebar />
//       <main
//         className="container my-5"
//         style={{
//           maxWidth: "1100px",
//           background: "#fff",
//           padding: "2rem 3rem",
//           borderRadius: "15px",
//           boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
//           marginLeft: "2rem",
//           fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//           fontSize: "15px",
//           color: "#333",
//         }}
//       >
//         <h2
//           style={{
//             color: "#4a5af9",
//             fontWeight: "800",
//             fontSize: "1.8rem",
//             letterSpacing: "1.2px",
//             textAlign: "center",
//             marginBottom: "3rem",
//           }}
//         >
//           Edit Doctor Profile
//         </h2>

//         <form onSubmit={handleSubmit} noValidate>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "1fr 1fr",
//               gap: "2rem 2.5rem",
//               alignItems: "start",
//             }}
//           >
//             {/* Full Name */}
//             <div>
//               <label htmlFor="name" style={{ fontWeight: "700" }}>
//                 Full Name
//               </label>
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 placeholder="Enter full name"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label htmlFor="email" style={{ fontWeight: "700" }}>
//                 Email (cannot change)
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={formData.email}
//                 readOnly
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ddd",
//                   backgroundColor: "#f0f0f5",
//                 }}
//               />
//             </div>

//             {/* Degree */}
//             <div>
//               <label htmlFor="degree" style={{ fontWeight: "700" }}>
//                 Degree
//               </label>
//               <input
//                 type="text"
//                 id="degree"
//                 name="degree"
//                 value={formData.degree}
//                 onChange={handleChange}
//                 placeholder="E.g., MBBS, MD"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Experience */}
//             <div>
//               <label htmlFor="experience" style={{ fontWeight: "700" }}>
//                 Experience
//               </label>
//               <input
//                 type="text"
//                 id="experience"
//                 name="experience"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 placeholder="E.g., 4 years"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label htmlFor="password" style={{ fontWeight: "700" }}>
//                 Password <small>(leave blank to keep current)</small>
//               </label>
//               <input
//                 type="password"
//                 id="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Enter new password if you want to change"
//                 autoComplete="new-password"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Phone Number */}
//             <div>
//               <label htmlFor="phoneNumber" style={{ fontWeight: "700" }}>
//                 Phone Number
//               </label>
//               <input
//                 type="tel"
//                 id="phoneNumber"
//                 name="phoneNumber"
//                 value={formData.phoneNumber}
//                 onChange={handleChange}
//                 placeholder="E.g., +91 1234567890"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Fees */}
//             <div>
//               <label htmlFor="fees" style={{ fontWeight: "700" }}>
//                 Consultation Fees (₹)
//               </label>
//               <input
//                 type="number"
//                 id="fees"
//                 name="fees"
//                 value={formData.fees}
//                 onChange={handleChange}
//                 min="0"
//                 placeholder="Enter fees in INR"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>

//             {/* Address */}
//             <div>
//               <label htmlFor="address" style={{ fontWeight: "700" }}>
//                 Address
//               </label>
//               <input
//                 type="text"
//                 id="address"
//                 name="address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 placeholder="Full address"
//                 style={{
//                   width: "100%",
//                   padding: "8px 10px",
//                   borderRadius: "8px",
//                   border: "1.8px solid #ccc",
//                 }}
//               />
//             </div>
//           </div>

//           {/* About Doctor */}
//           <div style={{ marginTop: "2.5rem" }}>
//             <label htmlFor="about" style={{ fontWeight: "700" }}>
//               About Doctor
//             </label>
//             <textarea
//               id="about"
//               name="about"
//               value={formData.about}
//               onChange={handleChange}
//               rows={5}
//               placeholder="Write a short bio or description"
//               style={{
//                 width: "100%",
//                 padding: "10px 14px",
//                 borderRadius: "10px",
//                 border: "1.8px solid #ccc",
//               }}
//             />
//           </div>

//           <button
//             type="submit"
//             style={{
//               marginTop: "3rem",
//               width: "30%",
//               height: "50px",
//               backgroundColor: "#4a5af9",
//               color: "#fff",
//               fontWeight: "700",
//               border: "none",
//               borderRadius: "12px",
//               cursor: "pointer",
//             }}
//           >
//             Update Profile
//           </button>
//         </form>
//       </main>
//     </div>
//   );
// };



import { useState, useEffect } from "react";
import axios from "axios";
import { Sidebar } from "./Sidebar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import"./index.css"

export const DocProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    degree: "",
    experience: "",
    password: "",
    phoneNumber: "",
    fees: "",
    address: "",
    about: "",
  });

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("doctorToken");
  axios.defaults.baseURL = "http://localhost:3005";

  // Fetch doctor profile
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!token) throw new Error("No token found");
        const payload = JSON.parse(atob(token.split(".")[1]));
        const doctorId = payload._id;

        const response = await axios.get(`/doctor/${doctorId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const doctor = response.data.doctor;

        setFormData({
          name: doctor.name || "",
          email: doctor.email || "",
          degree: doctor.degree || "",
          experience: doctor.experience || "",
          password: "",
          phoneNumber: doctor.phoneNumber || "",
          fees: doctor.fees || "",
          address: doctor.address || "",
          about: doctor.about || "",
        });

        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch doctor data:", error);
        toast.error("Failed to load profile");
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [token]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!token) throw new Error("No token found");
      const payload = JSON.parse(atob(token.split(".")[1]));
      const doctorId = payload._id;

      const dataToSend = { ...formData };
      if (!dataToSend.password || dataToSend.password.trim() === "") {
        delete dataToSend.password;
      }

      const response = await axios.put(`/doctor/${doctorId}`, dataToSend, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(response.data.message || "Profile updated successfully!");
      setFormData((prev) => ({ ...prev, password: "" }));
    } catch (error) {
      console.error("Failed to update doctor:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  };

  if (loading) return <div className="text-center">Loading...</div>;

  return (
    <div className="doc-profile-container">
      <Sidebar />
      <main className="doc-profile-main">
        <div className="doc-profile-card">
          <div className="card-body">
            <h2 className="doc-profile-title">Edit Doctor Profile</h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter full name"
                    className="form-input"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="form-label">Email (cannot change)</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    readOnly
                    className="form-input"
                  />
                </div>

                {/* Degree */}
                <div>
                  <label htmlFor="degree" className="form-label">Degree</label>
                  <input
                    type="text"
                    id="degree"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    placeholder="E.g., MBBS, MD"
                    className="form-input"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label htmlFor="experience" className="form-label">Experience</label>
                  <input
                    type="text"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="E.g., 4 years"
                    className="form-input"
                  />
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="form-label">Password</label>
                  <div>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter new password if you want to change"
                      autoComplete="new-password"
                      className="form-input"
                    />
                    <small className="password-hint">(leave blank to keep current)</small>
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="E.g., +91 1234567890"
                    className="form-input"
                  />
                </div>

                {/* Fees */}
                <div>
                  <label htmlFor="fees" className="form-label">Consultation Fees (₹)</label>
                  <input
                    type="number"
                    id="fees"
                    name="fees"
                    value={formData.fees}
                    onChange={handleChange}
                    min="0"
                    placeholder="Enter fees in INR"
                    className="form-input"
                  />
                </div>

                {/* Address */}
                <div>
                  <label htmlFor="address" className="form-label">Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Full address"
                    className="form-input"
                  />
                </div>
              </div>

              {/* About Doctor */}
              <div style={{ marginTop: "2.5rem" }}>
                <label htmlFor="about" className="form-label">About Doctor</label>
                <textarea
                  id="about"
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write a short bio or description"
                  className="form-textarea"
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="update-btn">
                Update Profile
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};