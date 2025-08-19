// // import React, { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import axios from "axios";
// // import {
// //   fetchStart,
// //   fetchUserSuccess,
// //   fetchFailure,
// //   deleteAppointment,
// // } from "../redux/appointmentSlice";
// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Card,
// //   Button,
// //   Spinner,
// // } from "react-bootstrap";
// // import { FaPhone, FaEnvelope } from "react-icons/fa";
// // import { toast } from "react-toastify";
// // import { loadRazorpayScript } from "../utils/loadRazorpayScript";

// // export const Appointments = () => {
// //   const dispatch = useDispatch();
// //   const { user, loading, error } = useSelector((state) => state.appointments);
// //   const userId = localStorage.getItem("userId");
// //   const [paidAppointments, setPaidAppointments] = useState([]);

// //   useEffect(() => {
// //     const fetchAppointments = async () => {
// //       dispatch(fetchStart());
// //       try {
// //         const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
// //         dispatch(fetchUserSuccess(res.data));
// //       } catch (err) {
// //         dispatch(fetchFailure(err.response?.data?.message || "Something went wrong"));
// //         toast.error("Failed to fetch appointments.");
// //       }
// //     };

// //     fetchAppointments();
// //   }, [dispatch, userId]);

// // const handleCancel = async (appointmentId) => {
// //   if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

// //   try {
// //     await axios.put(`http://localhost:3005/book/cancel/${appointmentId}`);
// //     toast.success("Appointment cancelled successfully.");

// //     // ✅ Refetch appointment list
// //     const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
// //     dispatch(fetchUserSuccess(res.data));

// //   } catch (err) {
// //     console.error(" Error while cancelling:", err.response?.data || err.message);
// //     toast.error("Something went wrong while cancelling.");
// //   }
// // };


// //   const handlePayment = async (id) => {
// //     try {
// //       const isLoaded = await loadRazorpayScript();
// //       if (!isLoaded) {
// //         toast.error("Razorpay SDK failed to load.");
// //         return;
// //       }

// //       const token = localStorage.getItem("token");

// //       const { data } = await axios.post(
// //         "http://localhost:3005/payment/payment-razorpay",
// //         { id },
// //         {
// //           headers: {
// //             token: token,
// //           },
// //         }
// //       );

// //       if (data.success) {
// //         initPay(data.order);
// //       } else {
// //         toast.error(data.message || "Order creation failed");
// //       }
// //     } catch (error) {
// //       console.error("Payment error:", error.response?.data || error.message);
// //       toast.error("Something went wrong while initiating payment.");
// //     }
// //   };

// // const initPay = (order) => {
// //   const options = {
// //     key: "rzp_test_iGeX2uzdAlcfqg", // ✅ Replace with your Razorpay key
// //     amount: order.amount,
// //     currency: order.currency,
// //     name: "Doctor Appointment",
// //     description: "Consultation Fee",
// //     order_id: order.id, // Razorpay Order ID
// //     handler: async function (response) {
// //       console.log("✅ Payment Success:", response);
// //       toast.success("Payment Successful!");

// //       try {
// //         // ✅ Call backend to update appointment status to 'confirmed'
// //         await axios.put("http://localhost:3005/book/update-status", {
// //           id: order.receipt, // receipt == appointmentId
// //         });

// //         // ✅ Update local state so UI shows "Paid"
// //         setPaidAppointments((prev) => [...prev, order.receipt]);
// //       } catch (err) {
// //         console.error("❌ Status update failed:", err);
// //         toast.error("Payment done, but failed to update status.");
// //       }
// //     },
// //     prefill: {
// //       name: "Yashika",
// //       email: "test@example.com",
// //       contact: "9999999999",
// //     },
// //     notes: {
// //       appointmentId: order.receipt, // for reference
// //     },
// //     theme: {
// //       color: "#0abde3",
// //     },
// //   };

// //   const rzp = new window.Razorpay(options);
// //   rzp.open();
// // };

// //   return (
// //     <Container className="mt-3">
// //       <h4 className="mb-3 text-muted">My Appointments</h4>

// //       {loading && <Spinner animation="border" variant="primary" />}
// //       {error && <p className="text-danger">{error}</p>}
// //       {!loading && user.length === 0 && <p>No appointments found.</p>}

// //       {user.map((appointment) => {
// //         const {
// //           doctor = {},
// //           date = "N/A",
// //           time = "N/A",
// //         } = appointment;

// //         const {
// //           name = "Doctor",
// //           speciality = "Speciality",
// //           address = "Not available",
// //           phoneNumber = "N/A",
// //           email = "N/A",
// //           image = "",
// //         } = doctor;

// //         return (
// //           <Card
// //             key={appointment._id}
// //             className="mb-2 shadow-sm"
// //             style={{
// //               borderLeft: "4px solid #5f6fff",
// //               borderRadius: "10px",
// //               padding: "10px 12px",
// //               backgroundColor: "#f9faff",
// //             }}
// //           >
// //             <Card.Body style={{ padding: "8px" }}>
// //               <Row className="align-items-center">
// //                 <Col xs={2} className="d-flex justify-content-center align-items-center">
// //                   <img
// //                     src={image || "https://via.placeholder.com/60?text=Dr"}
// //                     alt={name}
// //                     style={{
// //                       width: "120px",
// //                       height: "120px",
// //                       objectFit: "cover",
// //                       backgroundColor: "rgb(234, 239, 255)",
// //                       borderRadius: "8px",
// //                     }}
// //                   />
// //                 </Col>

// //                 <Col xs={7} style={{ fontSize: "0.85rem" }}>
// //                   <p className="fw-bold mb-1" style={{ fontSize: "1rem", color: "#88affc" }}>
// //                     {name}
// //                   </p>
// //                   <p className="mb-1"><strong>Speciality:</strong> {speciality}</p>
// //                   <p className="mb-1"><strong>Address:</strong> {address}</p>
// //                   <p className="mb-1">
// //                     <strong>Date:</strong> {date} &nbsp;&nbsp;
// //                     <strong>Time:</strong> {time}
// //                   </p>
// //                   <div className="d-flex gap-3 mt-1 text-muted" style={{ fontSize: "0.8rem" }}>
// //                     <span><FaPhone className="me-1" /> {phoneNumber}</span>
// //                     <span><FaEnvelope className="me-1" /> {email}</span>
// //                   </div>
// //                 </Col>

// // <Col xs={3} className="text-end d-flex flex-column justify-content-center gap-2">

// //   {/* {appointment.status === "cancelled" ? (
// //     <Button
// //       variant="outline-danger"
// //       size="sm"
// //       disabled
// //       style={{
// //         fontSize: "0.75rem",
// //         padding: "2px 8px",
// //         border: "1px solid red",
// //         color: "red",
// //         backgroundColor: "white",
// //         fontWeight: "bold",
// //         textTransform: "uppercase",
// //         height:"35px",
// //         width:"250px"
// //       }}
// //     >
// //       Appointment Cancelled
// //     </Button>
// //   ) : appointment.status === "confirmed" ? (
// //     <Button
// //       size="sm"
// //       variant="success"
// //       disabled
// //       style={{ fontSize: "0.75rem", padding: "2px 8px" }}
// //     >
// //       Paid
// //     </Button>
// //   ) : (
// //     <>
// //       <Button
// //         size="sm"
// //         style={{
// //           borderColor: "#5f6fff",
// //           backgroundColor: "#5f6fff",
// //           color: "white",
// //           padding: "2px 8px",
// //           fontSize: "0.75rem",
// //           height:"35px",
// //           width:"110px"
// //         }}
// //         onClick={() => handlePayment(appointment._id)}
// //       >
// //         Pay Online
// //       </Button>

// //       <Button
// //         variant="none"
// //         size="sm"
// //         style={{ fontSize: "0.75rem", padding: "2px 8px",height:"35px",width:"110px" ,color:"white",backgroundColor:"#fa525e"}}
// //         onClick={() => handleCancel(appointment._id)}
// //       >
// //         Cancel
// //       </Button>
// //     </>
// //   )} */}
  
// // {/* {appointment.status === "pending" ? (
// //   appointment.paymentType === "Online" ? (
// //     <Button size="sm" variant="info" disabled>
// //       Payment Done, Waiting Confirmation
// //     </Button>
// //   ) : (
// //     <>
// //       <Button size="sm" onClick={() => handlePayment(appointment._id)}>
// //         Pay Online
// //       </Button>

// //       <Button
// //         size="sm"
// //         onClick={async () => {
// //           try {
// //             await axios.put("http://localhost:3005/book/mark-cash-paid", { id: appointment._id });
// //             toast.success("Cash payment noted, waiting confirmation!");
// //             // Update local state optionally
// //           } catch (err) {
// //             toast.error("Something went wrong!");
// //           }
// //         }}
// //       >
// //         Pay Cash
// //       </Button>
// //     </>
// //   )
// // ) : appointment.status === "confirmed" ? (
// //   <Button size="sm" variant="success" disabled>
// //     Paid & Confirmed
// //   </Button>
// // ) : (
// //   <Button size="sm" variant="danger" disabled>
// //     Cancelled
// //   </Button>
// // )} */}


// // const isPending = appointment.status.toLowerCase() === "pending";
// // const hasPaid = appointment.paymentType; 

// // {isPending ? (
// //   !hasPaid ? (
// //     <>
// //       <Button size="sm" variant="primary" onClick={() => handlePayment(appointment._id)}>
// //         Pay Online
// //       </Button>
// //       <Button size="sm" variant="warning" onClick={() => handleCashPayment(appointment._id)}>
// //         Pay Cash
// //       </Button>
// //       <Button size="sm" variant="danger" onClick={() => handleCancel(appointment._id)}>
// //         Cancel
// //       </Button>
// //     </>
// //   ) : (
// //     <Button size="sm" variant="info" disabled>
// //       Payment Done, Waiting Confirmation
// //     </Button>
// //   )
// // ) : appointment.status.toLowerCase() === "confirmed" ? (
// //   <Button size="sm" variant="success" disabled>
// //     Paid & Confirmed
// //   </Button>
// // ) : (
// //   <Button size="sm" variant="danger" disabled>
// //     Cancelled
// //   </Button>
// // )}


// // </Col>
// //               </Row>
// //             </Card.Body>
// //           </Card>
// //         );
// //       })}
// //     </Container>
// //   );
// // };






import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  fetchStart,
  fetchUserSuccess,
  fetchFailure,
} from "../redux/appointmentSlice";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
} from "react-bootstrap";
import { FaPhone, FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";
import { loadRazorpayScript } from "../utils/loadRazorpayScript";

export const Appointments = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.appointments);
  const userId = localStorage.getItem("userId");
  const [paidAppointments, setPaidAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      dispatch(fetchStart());
      try {
        const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
        dispatch(fetchUserSuccess(res.data));
      } catch (err) {
        dispatch(fetchFailure(err.response?.data?.message || "Something went wrong"));
        toast.error("Failed to fetch appointments.");
      }
    };
    fetchAppointments();
  }, [dispatch, userId]);

  const handleCancel = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

    try {
      await axios.put(`http://localhost:3005/book/cancel/${appointmentId}`);
      toast.success("Appointment cancelled successfully.");

      // Refetch appointments
      const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
      dispatch(fetchUserSuccess(res.data));
    } catch (err) {
      console.error("Error while cancelling:", err.response?.data || err.message);
      toast.error("Something went wrong while cancelling.");
    }
  };

  const handlePayment = async (id) => {
    try {
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        toast.error("Razorpay SDK failed to load.");
        return;
      }

      const token = localStorage.getItem("token");

      const { data } = await axios.post(
        "http://localhost:3005/payment/payment-razorpay",
        { id },
        { headers: { token } }
      );

      if (data.success) {
        initPay(data.order);
      } else {
        toast.error(data.message || "Order creation failed");
      }
    } catch (error) {
      console.error("Payment error:", error.response?.data || error.message);
      toast.error("Something went wrong while initiating payment.");
    }
  };

  const initPay = (order) => {
    const options = {
      key: "rzp_test_iGeX2uzdAlcfqg",
      amount: order.amount,
      currency: order.currency,
      name: "Doctor Appointment",
      description: "Consultation Fee",
      order_id: order.id,
      handler: async function (response) {
        console.log("Payment Success:", response);
        toast.success("Payment Successful!");
        try {
          await axios.put("http://localhost:3005/book/update-status", {
            id: order.receipt, // appointmentId
          });
          setPaidAppointments((prev) => [...prev, order.receipt]);
        } catch (err) {
          console.error("Status update failed:", err);
          toast.error("Payment done, but failed to update status.");
        }
      },
      prefill: {
        name: "Yashika",
        email: "test@example.com",
        contact: "9999999999",
      },
      theme: { color: "#0abde3" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleCashPayment = async (id) => {
    try {
      await axios.put("http://localhost:3005/book/mark-cash-paid", { id });
      toast.success("Cash payment noted, waiting confirmation!");
      // Refetch appointments
      const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
      dispatch(fetchUserSuccess(res.data));
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while marking cash payment.");
    }
  };

  return (
    <Container className="mt-3">
      <h4 className="mb-3 text-muted">My Appointments</h4>

      {loading && <Spinner animation="border" variant="primary" />}
      {error && <p className="text-danger">{error}</p>}
      {!loading && user.length === 0 && <p>No appointments found.</p>}

      {user.map((appointment) => {
        const { doctor = {}, date = "N/A", time = "N/A" } = appointment;
        const { name = "Doctor", speciality = "Speciality", address = "N/A", phoneNumber = "N/A", email = "N/A", image = "" } = doctor;

        const isPending = appointment.status.toLowerCase() === "pending";
        const isConfirmed = appointment.status.toLowerCase() === "confirmed";
        const isCancelled = appointment.status.toLowerCase() === "cancelled";
        const hasPaid = appointment.paymentType !== "Cash" && appointment.paymentType !== null;

        return (
          <Card key={appointment._id} className="mb-2 shadow-sm" style={{ borderLeft: "4px solid #5f6fff", borderRadius: "10px", padding: "10px 12px", backgroundColor: "#f9faff" }}>
            <Card.Body style={{ padding: "8px" }}>
              <Row className="align-items-center">
                <Col xs={2} className="d-flex justify-content-center align-items-center">
                  <img
                    src={image || "https://via.placeholder.com/60?text=Dr"}
                    alt={name}
                    style={{ width: "120px", height: "120px", objectFit: "cover", backgroundColor: "rgb(234, 239, 255)", borderRadius: "8px" }}
                  />
                </Col>

                <Col xs={7} style={{ fontSize: "0.85rem" }}>
                  <p className="fw-bold mb-1" style={{ fontSize: "1rem", color: "#88affc" }}>{name}</p>
                  <p className="mb-1"><strong>Speciality:</strong> {speciality}</p>
                  <p className="mb-1"><strong>Address:</strong> {address}</p>
                  <p className="mb-1"><strong>Date:</strong> {date} &nbsp;&nbsp;<strong>Time:</strong> {time}</p>
                  <div className="d-flex gap-3 mt-1 text-muted" style={{ fontSize: "0.8rem" }}>
                    <span><FaPhone className="me-1" /> {phoneNumber}</span>
                    <span><FaEnvelope className="me-1" /> {email}</span>
                  </div>
                </Col>

                <Col xs={3} className="text-end d-flex flex-column justify-content-center gap-2">
                  {isPending && !hasPaid && (
                    <>
                      <Button size="sm" variant="primary" onClick={() => handlePayment(appointment._id)}>
                        Pay Online
                      </Button>
                      <Button size="sm" variant="warning" onClick={() => handleCashPayment(appointment._id)}>
                        Pay Cash
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => handleCancel(appointment._id)}>
                        Cancel
                      </Button>
                    </>
                  )}

                  {isPending && hasPaid && (
                    <Button size="sm" variant="info" disabled>
                      Payment Done, Waiting Confirmation
                    </Button>
                  )}

                  {isConfirmed && (
                    <Button size="sm" variant="success" disabled>
                      Paid & Confirmed
                    </Button>
                  )}

                  {isCancelled && (
                    <Button size="sm" variant="danger" disabled>
                      Cancelled
                    </Button>
                  )}
                </Col>
              </Row>
            </Card.Body>
          </Card>
        );
      })}
    </Container>
  );
};






// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import axios from "axios";
// import { fetchStart, fetchUserSuccess, fetchFailure } from "../redux/appointmentSlice";
// import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
// import { FaPhone, FaEnvelope } from "react-icons/fa";
// import { toast } from "react-toastify";
// import { loadRazorpayScript } from "../utils/loadRazorpayScript";

// export const Appointments = () => {
//   const dispatch = useDispatch();
//   const { user, loading, error } = useSelector((state) => state.appointments);
//   const userId = localStorage.getItem("userId");

//   // Track cash payments temporarily on frontend
//   const [cashPaidAppointments, setCashPaidAppointments] = useState([]);

//   useEffect(() => {
//     const fetchAppointments = async () => {
//       dispatch(fetchStart());
//       try {
//         const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
//         dispatch(fetchUserSuccess(res.data));
//       } catch (err) {
//         dispatch(fetchFailure(err.response?.data?.message || "Something went wrong"));
//         toast.error("Failed to fetch appointments.");
//       }
//     };
//     fetchAppointments();
//   }, [dispatch, userId]);

//   const refreshAppointments = async () => {
//     try {
//       const res = await axios.get(`http://localhost:3005/book/user/${userId}`);
//       dispatch(fetchUserSuccess(res.data));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleCancel = async (appointmentId) => {
//     if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
//     try {
//       await axios.put(`http://localhost:3005/book/cancel/${appointmentId}`);
//       toast.success("Appointment cancelled successfully.");
//       refreshAppointments();
//       setCashPaidAppointments((prev) => prev.filter((id) => id !== appointmentId));
//     } catch (err) {
//       console.error(err);
//       toast.error("Something went wrong while cancelling.");
//     }
//   };

//   const handleCashPayment = async (id) => {
//     try {
//       await axios.put("http://localhost:3005/book/mark-cash-paid", { id });
//       toast.success("Cash payment noted, waiting confirmation!");
//       setCashPaidAppointments((prev) => [...prev, id]);
//     } catch (err) {
//       console.error(err);
//       toast.error("Something went wrong while marking cash payment.");
//     }
//   };

//   const handlePayment = async (id) => {
//     try {
//       const isLoaded = await loadRazorpayScript();
//       if (!isLoaded) {
//         toast.error("Razorpay SDK failed to load.");
//         return;
//       }
//       const token = localStorage.getItem("token");
//       const { data } = await axios.post(
//         "http://localhost:3005/payment/payment-razorpay",
//         { id },
//         { headers: { token } }
//       );
//       if (data.success) initPay(data.order);
//       else toast.error(data.message || "Order creation failed");
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong while initiating payment.");
//     }
//   };

//   const initPay = (order) => {
//     const options = {
//       key: "rzp_test_iGeX2uzdAlcfqg",
//       amount: order.amount,
//       currency: order.currency,
//       name: "Doctor Appointment",
//       description: "Consultation Fee",
//       order_id: order.id,
//       handler: async (response) => {
//         toast.success("Payment Successful!");
//         try {
//           await axios.put("http://localhost:3005/book/update-status", { id: order.receipt });
//           refreshAppointments();
//         } catch (err) {
//           console.error(err);
//           toast.error("Payment done, but failed to update status.");
//         }
//       },
//       prefill: { name: "Yashika", email: "test@example.com", contact: "9999999999" },
//       theme: { color: "#0abde3" },
//     };
//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return (
//     <Container className="mt-3">
//       <h4 className="mb-3 text-muted">My Appointments</h4>

//       {loading && <Spinner animation="border" variant="primary" />}
//       {error && <p className="text-danger">{error}</p>}
//       {!loading && user.length === 0 && <p>No appointments found.</p>}

//       {user.map((appointment) => {
//         const { doctor = {}, date = "N/A", time = "N/A" } = appointment;
//         const { name = "Doctor", speciality = "Speciality", address = "N/A", phoneNumber = "N/A", email = "N/A", image = "" } = doctor;

//         const status = appointment.status.toLowerCase();
//         const hasPaidOnline = appointment.paymentType === "Online";
//         const hasCashPending = cashPaidAppointments.includes(appointment._id);

//         return (
//           <Card
//             key={appointment._id}
//             className="mb-2 shadow-sm"
//             style={{ borderLeft: "4px solid #5f6fff", borderRadius: "10px", padding: "10px 12px", backgroundColor: "#f9faff" }}
//           >
//             <Card.Body style={{ padding: "8px" }}>
//               <Row className="align-items-center">
//                 <Col xs={2} className="d-flex justify-content-center align-items-center">
//                   <img
//                     src={image || "https://via.placeholder.com/60?text=Dr"}
//                     alt={name}
//                     style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "8px", backgroundColor: "rgb(234,239,255)" }}
//                   />
//                 </Col>

//                 <Col xs={7} style={{ fontSize: "0.85rem" }}>
//                   <p className="fw-bold mb-1" style={{ fontSize: "1rem", color: "#88affc" }}>{name}</p>
//                   <p className="mb-1"><strong>Speciality:</strong> {speciality}</p>
//                   <p className="mb-1"><strong>Address:</strong> {address}</p>
//                   <p className="mb-1"><strong>Date:</strong> {date} &nbsp;&nbsp;<strong>Time:</strong> {time}</p>
//                   <div className="d-flex gap-3 mt-1 text-muted" style={{ fontSize: "0.8rem" }}>
//                     <span><FaPhone className="me-1" /> {phoneNumber}</span>
//                     <span><FaEnvelope className="me-1" /> {email}</span>
//                   </div>
//                 </Col>

//                 <Col xs={3} className="text-end d-flex flex-column justify-content-center gap-2">
//                   {status === "pending" && !hasPaidOnline && !hasCashPending && (
//                     <>
//                       <Button size="sm" variant="primary" onClick={() => handlePayment(appointment._id)}>Pay Online</Button>
//                       <Button size="sm" variant="warning" onClick={() => handleCashPayment(appointment._id)}>Pay Cash</Button>
//                       <Button size="sm" variant="danger" onClick={() => handleCancel(appointment._id)}>Cancel</Button>
//                     </>
//                   )}

//                   {status === "pending" && hasCashPending && (
//                     <Button size="sm" variant="info" disabled>Cash Payment Pending</Button>
//                   )}

//                   {status === "pending" && hasPaidOnline && (
//                     <Button size="sm" variant="info" disabled>Payment Done, Waiting Confirmation</Button>
//                   )}

//                   {status === "confirmed" && <Button size="sm" variant="success" disabled>Paid & Confirmed</Button>}

//                   {status === "cancelled" && <Button size="sm" variant="danger" disabled>Cancelled</Button>}
//                 </Col>
//               </Row>
//             </Card.Body>
//           </Card>
//         );
//       })}
//     </Container>
//   );
// };













