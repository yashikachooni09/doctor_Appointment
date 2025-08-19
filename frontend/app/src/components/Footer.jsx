import { Container, Row, Col } from "react-bootstrap";
import { assets } from "../assets";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#e9f0ff",
        color: "#343a40",
        paddingTop: "30px",
        paddingBottom: "30px",
        marginTop: "80px",
        borderTop: "1px solid #c1c8e4",
      }}
    >
      <Container>
        <Row className="mb-4">
          {/* Company Info */}
          <Col md={4} className="mb-3">
            <img
              src={assets.logo}
              alt="Prescripto Logo"
              style={{ height: "40px", objectFit: "contain" }}
            />
            <p
              style={{
                marginTop: "15px",
                fontSize: "0.85rem",
                lineHeight: "1.4",
                color: "#495057",
              }}
            >
              Simplifying your appointment booking with trusted doctors.<br/>
              Health, convenience & care at your fingertips.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3} className="mb-3">
            <h5
              style={{
                fontWeight: "600",
                marginBottom: "15px",
                fontSize: "1.1rem",
                color: "#212529",
              }}
            >
              Quick Links
            </h5>
            <ul
              className="list-unstyled"
              style={{ lineHeight: "1.8", fontSize: "0.95rem" }}
            >
              {["Home", "All Doctors", "About", "Contact"].map((text, idx) => {
                const hrefs = ["/", "/alldoctors", "/about", "/contact"];
                return (
                  <li key={idx}>
                    <a
                      href={hrefs[idx]}
                      style={{
                        color: "#343a40",
                        textDecoration: "none",
                        cursor: "pointer",
                      }}
                      onMouseOver={(e) => (e.target.style.color = "#1d3557")}
                      onMouseOut={(e) => (e.target.style.color = "#343a40")}
                    >
                      {text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3} className="mb-3">
            <h5
              style={{
                fontWeight: "600",
                marginBottom: "15px",
                fontSize: "1.1rem",
                color: "#212529",
              }}
            >
              Contact Us
            </h5>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#495057",
                marginBottom: "6px",
              }}
            >
              info@prescripto.com
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#495057",
                marginBottom: "6px",
              }}
            >
              +91 98765 43210
            </p>
            <p style={{ fontSize: "0.85rem", color: "#495057" }}>
              123 Health Street, Wellness City
            </p>
          </Col>

          {/* Follow Us - Social Media Icons in one line */}
          <Col md={2} className="mb-3">
            <h5
              style={{
                fontWeight: "600",
                marginBottom: "15px",
                fontSize: "1.1rem",
                color: "#212529",
              }}
            >
              Follow Us
            </h5>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "15px",
                fontSize: "1.4rem",
                color: "#343a40",
              }}
            >
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    style={{
                      color: "#343a40",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "#1d3557")}
                    onMouseOut={(e) => (e.target.style.color = "#343a40")}
                  >
                    <Icon />
                  </a>
                )
              )}
            </div>
          </Col>
        </Row>

        {/* Bottom Line */}
        <Row>
          <Col
            className="text-center"
            style={{
              borderTop: "1px solid #c1c8e4",
              paddingTop: "15px",
              color: "#6c757d",
              fontSize: "0.8rem",
            }}
          >
            &copy; 2025 Prescripto. All Rights Reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
