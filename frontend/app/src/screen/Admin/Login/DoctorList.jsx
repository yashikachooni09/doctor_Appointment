import { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  Row,
  Col,
  Spinner,
  Container,
  Form,
} from "react-bootstrap";
import { Sidebar } from "./Sidebar";
import "./index.css";

export const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:3005/admin/doctor-list");
        setDoctors(res.data.doctors);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleApprovalChange = async (id, approved) => {
    try {
      await axios.put(`http://localhost:3005/admin/doctor-approve/${id}`, {
        approved,
      });
      setDoctors((prev) =>
        prev.map((doc) =>
          doc._id === id ? { ...doc, isApproved: approved } : doc
        )
      );
    } catch (err) {
      console.error("Error updating approval:", err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f5f9fc",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <Sidebar />

      <Container fluid className="p-4">
        <h2
          className="text-primary mb-4"
          style={{
            fontWeight: "600",
            color: "#1a5fa9",
            fontSize: "1.8rem",
            letterSpacing: "0.5px",
          }}
        >
          Doctor Directory
        </h2>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3 text-muted">Loading doctors...</p>
          </div>
        ) : (
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {doctors.map((doctor) => (
              <Col key={doctor._id}>
                <Card
                  className="shadow-sm border-0 rounded-4 hover-lift"
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "16px",
                    overflow: "hidden",
                    width: "100%",
                    maxWidth: "340px",
                    margin: "0 auto",
                    transition: "all 0.3s ease",
                  }}
                >
                  {/* Image Section */}
                  <div
                    style={{
                      height: "200px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px",
                      backgroundColor: "transparent",
                    }}
                  >
                    <Card.Img
                      src={
                        doctor.image ||
                        "https://via.placeholder.com/200x200/1a5fa9/ffffff?text=Dr"
                      }
                      alt={doctor.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "12px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.06)",
                        backgroundColor: "#e8f1fc",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <Card.Body
                    style={{
                      padding: "16px",
                      backgroundColor: "#f8fbfd",
                    }}
                  >
                    <Card.Title
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: "600",
                        color: "#1a5fa9",
                        margin: "0 0 6px 0",
                      }}
                    >
                      Dr. {doctor.name}
                    </Card.Title>
                    <Card.Subtitle
                      className="mb-3"
                      style={{
                        fontSize: "0.95rem",
                        color: "#91c1ff",
                        fontWeight: "500",
                      }}
                    >
                      {doctor.speciality}
                    </Card.Subtitle>

                    <div
                      style={{
                        fontSize: "0.9rem",
                        lineHeight: "1.7",
                        color: "#333",
                      }}
                    >
                      <strong style={{ color: "#1a5fa9" }}>Email:</strong>{" "}
                      {doctor.email} <br />
                      <strong style={{ color: "#1a5fa9" }}>Experience:</strong>{" "}
                      {doctor.experience} yrs <br />
                      <strong style={{ color: "#1a5fa9" }}>Fees:</strong> ₹
                      {doctor.fees} <br />
                      <strong style={{ color: "#1a5fa9" }}>Approved:</strong>{" "}
                      <Form.Check
                        type="checkbox"
                        checked={doctor.isApproved || false}
                        onChange={(e) =>
                          handleApprovalChange(doctor._id, e.target.checked)
                        }
                        style={{ display: "inline-block", marginLeft: "8px" , accentColor: "red"}}
                      />
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Hover Effect */}
      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 24px rgba(26, 95, 169, 0.15) !important;
        }
      `}</style>
    </div>
  );
};
