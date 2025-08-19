import { Container, Row, Col } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { specialityData } from '../../assets/assets';
import { Link } from "react-router-dom";
import "./index.css"
export const SpecialityMenu = () => {
    return (
        <>
            <Container id="speciality" className="speciality-container">
                <Row>
                    <Col>
                        <p className="speciality-title">
                            Find by Speciality
                        </p>
                        <p className="speciality-subtitle">
                            Simply browse through our extensive list of trusted doctors,<br /> schedule your appointment hassle-free.
                        </p>
                    </Col>
                </Row>

                {/* Actual Speciality List */}
                <Row className="speciality-list mt-4">
    {specialityData.map((item, index) => (
      <Col
        key={index}
        xs={4}
       lg="auto"   // Don’t force width, let all items fit in one row on lg
           // 2 per row
        className="mb-4 d-flex justify-content-center"
      >
        <Link to={`/doctors/${item.speciality}`} className="speciality-link">
          <img src={item.image} alt={item.speciality} className="speciality-image" />
          <p className="speciality-name">{item.speciality}</p>
        </Link>
      </Col>
    ))}
  </Row>
            </Container>
        </>
    )
}
