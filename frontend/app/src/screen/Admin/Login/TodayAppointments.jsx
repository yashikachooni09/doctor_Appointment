import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUserMd } from "react-icons/fa";  // Doctor icon

export const TodayAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/admin/today-appointments")
      .then(res => setAppointments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h3 style={{ borderBottom: "2px solid #007BFF", marginTop:"50px", paddingBottom: "8px", color: "#5f6fff" }}>
        Today's Appointments
      </h3>

      {appointments.length === 0 && (
        <p style={{ color: "#555", marginTop: "20px" }}>No appointments today</p>
      )}

      <ul style={{ listStyleType: "none", padding: 0, marginTop: "20px" }}>
        {appointments.map(app => (
          <li
            key={app._id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 16px",
              marginBottom: "10px",
              borderRadius: "8px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              backgroundColor: "#edf9fc"
            }}
          >
            {/* Doctor Image or Icon */}
          
              <FaUserMd style={{ fontSize: "30px", color: "#5f6fff" }} />
            

            {/* Appointment Info */}
            <div style={{ fontSize: "16px", color: "#333" }}>
              <strong>{app.doctor.name}</strong> <br/>{app.date} | {app.time} |{" "}
              <span
                style={{
                  textTransform: "capitalize",
                  color:
                    app.status === "confirmed"
                      ? "green"
                      : app.status === "pending"
                      ? "orange"
                      : "red",
                  fontWeight: "600",
                }}
              >
                {app.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
