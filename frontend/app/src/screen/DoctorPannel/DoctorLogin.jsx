import { Container, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export const DoctorLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post("http://localhost:3005/doctor/login", {
        email,
        password,
      });

      toast.success(response.data.message);
      localStorage.setItem("doctorToken", response.data.token);
      localStorage.setItem("doctorInfo", JSON.stringify(response.data.doctor));

      setTimeout(() => {
        navigate("/doctor/dashboard");
      }, 1000);
    } catch (error) {
      console.error("Login failed:", error);
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="d-flex flex-col justify-content-center">
      <Container
        className="bg-light mt-5 rounded shadow"
        style={{ height: "350px", width: "420px" }}
      >
        <p className="text-center fs-4 fw-bold">
          <span style={{ color: "rgb(95, 111, 255)" }}>Doctor</span> Login
        </p>

        <Form.Group>
          <Form.Label>Email</Form.Label>
          <Form.Control type="text" name="email" required />
        </Form.Group>

        <Form.Group>
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" name="password" required />
        </Form.Group>

        <Button
          type="submit"
          className="mt-4 mx-auto w-100 d-block"
          style={{ backgroundColor: "rgb(95, 111, 255)" }}
        >
          Login
        </Button>

        {/* 🔗 Link to Admin Login */}
        <p className="text-center mt-4">
          Admin Login?{" "}
          <Link to="/admin/login" style={{ color: "rgb(95, 111, 255)", textDecoration: "none" }}>
            Click here
          </Link>
        </p>
      </Container>
    </Form>
  );
};
