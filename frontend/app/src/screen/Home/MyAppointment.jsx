import { Container, Row, Col } from "react-bootstrap";
import { assets } from "../../assets";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export const Appointment = () => {
  const navigate = useNavigate();
  return (
    <>
      <Container 
        className="rounded last-container mt-4" 
        style={{ 
          backgroundColor: "rgb(95, 111, 255)",
          maxWidth: "100%",    
          padding: "20px",     
        }}
      >
        <Row className="align-items-center">
          {/* Left Side Text + Button */}
          <Col xs={12} md={6} className="text-center text-md-start">
            <h1 className="pt-5 fw-bold text-white appointment-text" >
            
              Book Appointment
            </h1>
            <br />
            <h1 className="fw-bold text-white  t2"
         
            >
              With 100+ Trusted Doctors
            </h1>
        
              <button onClick ={()=> navigate("/register")}
                className="bg-white button text-muted pt-2 p-4 pl-5 rounded-full px-8 py-3 text-center mt-3"

              >
                Create account
              </button>
            
          </Col>

          {/* Image only on medium+ devices */}
          <Col xs={12} md={6} className="d-none d-md-block">
            <img className="doctor-girl" src={assets.appointment_img} alt="" />
          </Col>
        </Row>
      </Container>
    </>
  );
};
