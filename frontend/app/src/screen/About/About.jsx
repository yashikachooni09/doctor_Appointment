import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaHeartbeat,
  FaLightbulb,
  FaUsers,
  FaShieldAlt,
} from "react-icons/fa";
import "./index.css";
import { assets } from "../../assets";

export const About = () => {
  return (
    <Container className="about-section py-5">
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={assets.about_image}
            alt="About"
            className="about-image" height="100px"
          />
        </Col>

        <Col md={6}>
          <h2 className="section-title">About Us</h2>
          <p className="section-description">
            Welcome to Prescripto – your trusted partner in making healthcare accessible and seamless. Our platform simplifies appointment booking and bridges the gap between doctors and patients through smart healthcare solutions.
          </p>
        </Col>
      </Row>

      <Row className="gy-4">
        <Col md={6}>
          <Card className="info-card">
            <Card.Body>
              <h5 className="card-heading">Our Mission</h5>
              <p>
                Our mission is to simplify healthcare by using technology that brings convenience, trust, and excellence to both patients and medical professionals.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="info-card">
            <Card.Body>
              <h5 className="card-heading">Who We Are</h5>
              <p>
                We are a team of developers, healthcare professionals, and visionaries working together to transform the digital healthcare experience in India and beyond.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h3 className="core-title mt-5 mb-4">Our Core Values</h3>
      <Row className="gy-4">
        <Col md={6} lg={3}>
          <Card className="value-card">
            <Card.Body>
              <FaHeartbeat className="value-icon" />
              <h6>Patient-Centered</h6>
              <p className="small">
                We focus on what matters most — patient trust, care, and ease.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="value-card">
            <Card.Body>
              <FaShieldAlt className="value-icon" />
              <h6>Integrity</h6>
              <p className="small">
                Trust, transparency, and secure experiences define us.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="value-card">
            <Card.Body>
              <FaLightbulb className="value-icon" />
              <h6>Innovation</h6>
              <p className="small">
                We adapt and grow with technology to deliver the best solutions.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="value-card">
            <Card.Body>
              <FaUsers className="value-icon" />
              <h6>Collaboration</h6>
              <p className="small">
                We work with doctors, clinics, and users to shape the future.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
