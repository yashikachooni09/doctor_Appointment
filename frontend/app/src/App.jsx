// import { Routes, Route } from "react-router-dom";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // import { MainLayout } from "./components/MainLayout";
// // import { AdminLayout } from "./screen/Admin/AdminLayout/AdminLayout";
// // import { AppNavbar } from "./components/AppNavbar";

// import { Home } from "./screen/Home/Home";
// import { Login } from "./screen/Login/Login";
// import { Register } from "./screen/Login/Register";
// import { About } from "./screen/About/About";
// import { SpecialityMenu } from "./screen/Home/specialityMenu";
// import { Contact } from "./screen/Contact/Contact";
// import { Doctor } from "./screen/Doctors/Doctor";
// import { BookAppointment } from "./screen/Home/BookAppointment";
// import { ForgotPasswd } from "./screen/Login/ForgotPwd";
// import { VerifyOtp } from "./screen/Login/VerifyOtp";
// import { ResetPwd } from "./screen/Login/ResetPwd";
// import { ProtectedRoute } from "./components/auth/ProtectedRoute";
// import { MyProfile } from "./screen/MyProfile";
// import { Appointment } from "./screen/Home/MyAppointment";

// import { AdminLogin } from "./screen/Admin/Login/Login";
// import { Dashboard } from "./screen/Admin/Login/Dashboard";
// import { AddDoctor } from "./screen/Admin/Login/Add_doctor";
// import { DoctorList } from "./screen/Admin/Login/DoctorList";
// import { AllAppointments } from "./screen/Admin/Login/AllAppointments";

// import { PatientAppointments } from "./screen/DoctorPannel/Appointment";
// import { DoctorLogin } from "./screen/DoctorPannel/DoctorLogin";
// import { DocDashboard } from "./screen/DoctorPannel/Dashboard";
// import { DocProfile } from "./screen/DoctorPannel/Profile";



// import { AppNavbar } from "./components/NewNav";
// import { Footer } from "./components/Footer";import { Appointments } from "./screen/Appointment";
// function App() {
//   return (
//     <>
//     <AppNavbar/>
//     <Routes>
//       <Route path="/" element={<Home />} />
//       {/* <Route path = '/about' element = {<About/>}></Route> */}
//       <Route path = "/contact" element = {<Contact />} ></Route>
//       <Route path = "/doctors" element = {<Doctor/>} ></Route>
//       <Route path = "/doctors/:speciality" element ={<Doctor />} ></Route>
//       <Route path = "/appointment/:id" element = {<BookAppointment/>} ></Route>
//       <Route path="/user/login" element = {<Login/>}></Route>
//       <Route path = "/specialist" element = {<SpecialityMenu />}></Route>
//       <Route path = "/register" element = {<Register></Register>}></Route>
//       <Route path = "/forgot-password" element = {<ForgotPasswd/>}></Route>
//       <Route path = "/verify-otp" element = {<VerifyOtp/>}></Route>
//       <Route path = "/reset-password" element = {<ResetPwd/>}></Route>
//       <Route path = "/my-appointments" element = {<PatientAppointments />}></Route>

// <Route path="/appointment" element={<Appointments/>}></Route>
//       <Route path ="/my-profile" element={
//         <ProtectedRoute>
//         <MyProfile/>
//         </ProtectedRoute>
//         }></Route>



//           <Route
//   path="/about"
//   element={
//       <About />
//   }
// />

// <Route path="/admin/login" element={<AdminLogin/>}></Route>
// <Route path = "/admin/dashboard" element={<Dashboard/>}></Route>
// <Route path = "/add-doctor" element={<AddDoctor/>}></Route>
// <Route path = "/doctor-list" element={<DoctorList/>}></Route>
// <Route path = "/appointments" element = {<AllAppointments/>}></Route>

//   {/* <Route path="/admin/login" element={<AdminLogin />} />

//         {/* Admin routes with navbar/layout */}
//         {/* <Route path="/admin" element={<AdminLayout />}>
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="add-doctor" element={<AddDoctor />} />
//           <Route path="doctor-list" element={<DoctorList />} />
//           <Route path="appointments" element={<AllAppointments />} /> */}
//           {/* Add more admin routes here */}
//         {/* </Route>  */}

// {/* Doctor routes */}
//   <Route path="/doctor/login" element={<DoctorLogin />} />
//   <Route path = "/doctor/appointment" element={<PatientAppointments/>}></Route>
//   <Route path = "/doctor/dashboard" element={<DocDashboard/>}></Route>
//   <Route path="/doctor/profile" element={<DocProfile/>}></Route>
//     </Routes>



//     <Footer/>

//       <ToastContainer position="top-right" autoClose={3000} />
//     </>
//   );
// }

// export default App;





import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Home } from "./screen/Home/Home";
import { Login } from "./screen/Login/Login";
import { Register } from "./screen/Login/Register";
import { About } from "./screen/About/About";
import { SpecialityMenu } from "./screen/Home/specialityMenu";
import { Contact } from "./screen/Contact/Contact";
import { Doctor } from "./screen/Doctors/Doctor";
import { BookAppointment } from "./screen/Home/BookAppointment";
import { ForgotPasswd } from "./screen/Login/ForgotPwd";
import { VerifyOtp } from "./screen/Login/VerifyOtp";
import { ResetPwd } from "./screen/Login/ResetPwd";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { MyProfile } from "./screen/MyProfile";
import { Appointment } from "./screen/Home/MyAppointment";

import { AdminLogin } from "./screen/Admin/Login/Login";
import { Dashboard } from "./screen/Admin/Login/Dashboard";
import { AddDoctor } from "./screen/Admin/Login/Add_doctor";
import { DoctorList } from "./screen/Admin/Login/DoctorList";
import { AllAppointments } from "./screen/Admin/Login/AllAppointments";

import { PatientAppointments } from "./screen/DoctorPannel/Appointment";
import { DoctorLogin } from "./screen/DoctorPannel/DoctorLogin";
import { DocDashboard } from "./screen/DoctorPannel/Dashboard";
import { DocProfile } from "./screen/DoctorPannel/Profile";

import { AppNavbar } from "./components/NewNav";
import { DocNavbar } from "./screen/DoctorPannel/Navbar";
import { Footer } from "./components/Footer";
import { Appointments } from "./screen/Appointment";

function App() {
  const location = useLocation();

  // Determine which navbar to show
  const isDoctorRoute = location.pathname.startsWith("/doctor");
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* Conditional Navbar */}
      {isDoctorRoute || isAdminRoute ? <DocNavbar /> : <AppNavbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/all-doctors" element={<Doctor />} />
        <Route path="/doctors/:speciality" element={<Doctor />} />
        <Route path="/appointment/:id" element={<BookAppointment />} />
        <Route path="/user/login" element={<Login />} />
        <Route path="/specialist" element={<SpecialityMenu />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPasswd />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPwd />} />
        <Route path="/my-appointments" element={<PatientAppointments />} />
        <Route path="/appointment" element={<Appointments />} />
        <Route
          path="/my-profile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />
        <Route path="/about" element={<About />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/add-doctor" element={<AddDoctor />} />
        <Route path="/admin/doctor-list" element={<DoctorList />} />
        <Route path="/admin/appointments" element={<AllAppointments />} />

        {/* Doctor Routes */}
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/appointment" element={<PatientAppointments />} />
        <Route path="/doctor/dashboard" element={<DocDashboard />} />
        <Route path="/doctor/profile" element={<DocProfile />} />
      </Routes>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
