import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { assets } from "../../assets";
import "./index.css";

export const Contact = () => {
  return (
    <section className="contact-section bg-light py-5">
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="contact-card d-flex flex-column flex-md-row shadow rounded-4 overflow-hidden bg-white">
              {/* Left: Image */}
              <div className="contact-img-wrap w-100 w-md-50">
                <img
                  src={assets.contact_image}
                  alt="Contact"
                  className="img-fluid h-100 w-100 object-fit-cover"
                />
              </div>

              {/* Right: Form */}
              <div className="contact-form-wrap p-4 p-md-5 w-100">
                <h4 className="fw-bold text-dark mb-3">Contact Us</h4>
                <p className="text-muted mb-4" style={{ fontSize: "14px" }}>
                  Have questions or feedback? Reach out to us below.
                </p>

                <Form>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label className="form-label-custom">Name</Form.Label>
                    <Form.Control type="text" placeholder="Your name" />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label className="form-label-custom">Email</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formMessage">
                    <Form.Label className="form-label-custom">Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Write your message..."
                    />
                  </Form.Group>

                  <Button style={{backgroundColor:"#5f6fff"}} className="rounded-pill px-4">
                    Send Message
                  </Button>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
