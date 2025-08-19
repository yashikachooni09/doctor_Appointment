import { Container, Row, Col } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { Footer } from "../../components/Footer";

export const Cards = () => {
    return (
        <>
            <Container style={{ minHeight: '300px', paddingBottom: '90px', marginBottom: '50px' }}>
                <Row>
                    <Col md={6}>
                        <h1 className="fs-4 heading mt-5"> WHY <span className="us">CHOOSE US</span></h1>
                    </Col>
                </Row>

                <Row className="p-5 text-center cards justify-content-center">
                    <Col xs={12} md={4} className="custom-border-end pt-5 card1">
                        <p><strong>EFFICIENCY:</strong></p>
                        <p>Streamlined appointment scheduling <br /> that fits into your busy lifestyle.</p>
                    </Col>

                    <Col xs={12} md={4} className="custom-border-end pt-5 card1">
                        <p><strong>CONVENIENCE:</strong></p>
                        <p>Access to a network of trusted <br /> healthcare professionals in your area.</p>
                    </Col>

                    <Col xs={12} md={4} className="pt-5 card1">
                        <p><strong>PERSONALIZATION:</strong></p>
                        <p>Tailored recommendations and reminders to <br /> help you stay on top of your health.</p>
                    </Col>
                </Row>
            </Container>

            {/* <Footer /> */}
        </>
    );
};
