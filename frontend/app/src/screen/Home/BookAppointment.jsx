import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { doctors } from "../../assets";
import { Container, Row, Col, Button } from "react-bootstrap";
import moment from "moment";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addAppointment } from "../../redux/appointmentSlice";

export const BookAppointment = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const doctor = doctors.find((doc) => String(doc._id) === String(id));
  const relatedDoctors = doctors.filter(
    (doc) => doc.speciality === doctor?.speciality && doc._id !== id
  );

  const [selectedDate, setSelectedDate] = useState(moment().format("YYYY-MM-DD"));
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);

  const next7Days = Array.from({ length: 7 }, (_, i) =>
    moment().add(i, "days")
  );

  // ✅ Generate 30-min time slots from 10:00 to 23:30
  const generateTimeSlots = (startTime, endTime, intervalMins, date) => {
    const now = moment();
    const selected = moment(date, "YYYY-MM-DD");
    const isToday = selected.isSame(now, "day");

    const slots = [];
    let start = moment(startTime, "HH:mm");
    const end = moment(endTime, "HH:mm");

    if (isToday) {
      if (now.isAfter(end)) return [];
      const minutes = now.minutes();
      const rounded = minutes % intervalMins === 0 ? 0 : intervalMins - (minutes % intervalMins);
      start = now.clone().add(rounded, "minutes").startOf("minute");
    }

    while (start <= end) {
      slots.push(start.format("hh:mm A"));
      start.add(intervalMins, "minutes");
    }

    return slots;
  };

  const bookingSlots = generateTimeSlots("10:00", "23:30", 30, selectedDate);
  const availableSlots = bookingSlots.filter(slot => !bookedSlots.includes(slot));

  useEffect(() => {
    const fetchBookedSlots = async () => {
      try {
        const res = await axios.get(`http://localhost:3005/book/doctor/${id}/slots?date=${selectedDate}`);
        setBookedSlots(res.data.bookedSlots || []);
      } catch (err) {
        console.error("Error fetching slots:", err);
      }
    };
    fetchBookedSlots();
  }, [selectedDate, id]);

const handleBook = async () => {
  const user = localStorage.getItem("userId");
  if (!user) {
    toast.warn("Please login to book an appointment.");
    setTimeout(() => {
      navigate("/user/login");
    }, 1500);
    return;
  }

  try {
    const res = await axios.post("http://localhost:3005/book/appointment", {
      user,
      doctor: doctor._id,
      date: selectedDate,
      time: selectedSlot,
    });

    toast.success("Appointment booked successfully");

    // ✅ Redux: add appointment to store
    dispatch(addAppointment(res.data.appointment)); // API must return appointment object

    // ✅ Redirect to My Appointments page
    navigate("/appointment");

  } catch (err) {
    toast.error(err.response?.data?.msg || "Something went wrong");
  }
};
  if (!doctor) {
    return (
      <Container className="mt-5">
        <h2>Doctor Not Found</h2>
        <p>Please check the URL or try again later.</p>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <Row className="align-items-center">
        <Col md={4} xs={12} className="text-center mb-4 mb-md-0">
          <img
            src={doctor.image}
            alt={doctor.name}
            style={{
              width: "100%",
              maxWidth: "300px",
              height: "300px",
              backgroundColor: "#5f6fff",
              borderRadius: "12px",
              objectFit: "contain",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          />
        </Col>

        <Col md={8} xs={12}>
          <div className="border rounded p-4 h-100 shadow-sm bg-light">
            <h2 className="fw-bold">{doctor.name}</h2>
            <p className="text-secondary mb-1">{doctor.degree} - {doctor.speciality}</p>
            <p className="mb-2"><strong>Experience:</strong> {doctor.experience}</p>
            <p><strong>About:</strong><br />{doctor.about}</p>
            <p><strong>Fees:</strong> ₹{doctor.fees}</p>
          </div>
        </Col>
      </Row>

      <hr className="my-4" />
      <h4 className="mb-3 fw-semibold">Book Your Appointment</h4>

      {/* ✅ Date Selection */}
      <Row className="mb-4">
        <Col xs={12}>
          <h6 className="mb-3">Select Date:</h6>
          <div className="d-flex flex-wrap gap-3">
            {next7Days.map((dateObj) => {
              const formatted = dateObj.format("YYYY-MM-DD");
              return (
                <div
                  key={formatted}
                  onClick={() => setSelectedDate(formatted)}
                  className={`text-center px-3 py-2 rounded-4 shadow-sm cursor-pointer ${
                    selectedDate === formatted ? "bg-primary text-white" : "bg-white"
                  }`}
                  style={{
                    width: "80px",
                    border: `1px solid ${selectedDate === formatted ? "#5f6fff" : "#dee2e6"}`,
                    cursor: "pointer",
                    transition: "0.2s all ease-in-out",
                  }}
                >
                  <div className="fw-bold" style={{ fontSize: "14px" }}>
                    {dateObj.format("ddd")}
                  </div>
                  <div style={{ fontSize: "13px" }}>
                    {dateObj.format("MMM D")}
                  </div>
                </div>
              );
            })}
          </div>
        </Col>
      </Row>

      {/* ✅ Time Slot Selector with Scroll */}
      <Row className="mb-4">
        <Col xs={12}>
          <h6 className="mb-4">Select Time Slot:</h6>
         <div
  className="d-flex gap-2 overflow-auto "
  style={{
    scrollSnapType: "x mandatory",
    maxWidth: "830px",
    paddingBottom: "10px",
    whiteSpace: "nowrap",
    marginLeft:0
  }}
>

            {availableSlots.length === 0 ? (
              <p className="text-muted">No available slots for today.</p>
            ) : (
              availableSlots.map((slot) => (
                <Button
                  key={slot}
                  variant={selectedSlot === slot ? "primary" : "outline-primary"}
                  onClick={() => setSelectedSlot(slot)}
                  className="rounded-pill px-3 py-2 flex-shrink-0"
                  style={{
                    scrollSnapAlign: "start",
                    minWidth: "110px",
                  }}
                >
                  {slot}
                </Button>
              ))
            )}
          </div>
        </Col>
      </Row>

      {/* ✅ Booking Button */}
      <div className="text-center mb-5">
        <Button
          disabled={!selectedDate || !selectedSlot}
          onClick={handleBook}
          style={{
            backgroundColor: "#5f6fff",
            borderColor: "#5f6fff",
            padding: "10px 25px",
            borderRadius: "30px",
            fontWeight: "600"
          }}
        >
          Book Appointment
        </Button>
      </div>
    </Container>
  );
};






