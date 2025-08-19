import { Container, Row, Col, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { assets } from "../../assets";
import { SpecialityMenu } from "./specialityMenu";
import './index.css'; // Media query file
import { TopDoctors } from "./TopDoctors";
import { Appointment } from "./MyAppointment";

export const Home = () => {
    return (
        <>
            <Container
                className="text-white mt-4 rounded"
                style={{ maxWidth: "1300px", backgroundColor: "rgb(95, 111, 255)" }} 
            >
                <Row className="align-items-center h-100">
                    {/* Left Column */}
                    <Col xs={12} md={6} className="d-flex flex-column justify-content-center px-md-5 px-3 text-center text-md-start">
                        <p style={{ fontSize: "36px", fontWeight: "bold", lineHeight: "1.2" }}>
                            Book Appointment <br /> With Trusted Doctors
                        </p>

                        <div className="d-flex flex-column flex-sm-row align-items-center gap-3 mt-3">
                            <img src={assets.group_profiles} alt="profiles" style={{ width: "100px" }} />
                            <p style={{ color: "white", margin: 0 }}>
                                Simply browse through our extensive list of trusted doctors,<br className="d-none d-md-block" />
                                schedule your appointment hassle-free.
                            </p>
                        </div>

                        <a href="#speciality" className="mt-3 d-inline-block">
                            <Button
                                className="transition-all duration-300 hover:scale-105 mt-3"
                                style={{
                                    backgroundColor: "white",
                                    color: "black",
                                    border: "none",
                                    borderRadius: "50px",
                                    padding: "10px 25px",
                                    width: "200px",
                                }}
                            >
                                Book appointment →
                            </Button>
                        </a>
                    </Col>

                    {/* Right Column */}
                    <Col xs={12} md={6} className="d-flex justify-content-center align-items-center mt-4 mt-md-0">
                        <img
                            src={assets.header_img}
                            alt="doctor"
                            className="img-fluid home-img" 
                        />
                    </Col>
                </Row>
            </Container>

            <SpecialityMenu />
            <TopDoctors/>
            <Appointment/>
        </>
    );
}
