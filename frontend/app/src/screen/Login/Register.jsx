import { useFormik } from "formik";
import * as Yup from "yup";
import { Container, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

export const Register = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      userName: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      userName: Yup.string()
        .matches(/^[A-Za-z ]+$/, "Only alphabets allowed")
        .min(3, "Name too short")
        .required("Name is required"),
      email: Yup.string().email("Enter valid email").required("Email is required"),
      password: Yup.string()
        .min(6, "At least 6 characters")
        .matches(/[a-z]/, "Add a lowercase letter")
        .matches(/[A-Z]/, "Add an uppercase letter")
        .matches(/[0-9]/, "Add a number")
        .matches(/[@$!%*?&#]/, "Add a special symbol")
        .required("Password is required"),
    }),
    validateOnChange: false,

    onSubmit: async (values) => {
      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        Object.values(errors).forEach((err) => toast.error(err));
        return;
      }

      try {
        const res = await axios.post("http://localhost:3005/signup", {
          name: values.userName,
          email: values.email,
          password: values.password,
        });

        toast.success(res.data.message || "Registered successfully!");
        formik.resetForm();
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("isLogin","false");
        navigate("/");
      } catch (error) {
        const msg = error.response?.data?.message || "Something went wrong";
        toast.error(msg);
      }
    },
  });

  return (
    <Container fluid className="register-container">
      <div className="register-box mt-5">
        <h2 className="mb-3 text-muted">Create Account</h2>
        <p className="mb-4 text-muted">Please sign up to book appointment</p>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            formik.validateForm().then((errors) => {
              toast.dismiss();
              if (Object.keys(errors).length > 0) {
                toast.error(Object.values(errors)[0]);
              } else {
                formik.handleSubmit();
              }
            });
          }}
        >
          <Form.Group className="mb-3 w-100" controlId="userName">
            <Form.Label className="text-muted">User Name</Form.Label>
            <Form.Control
              type="text"
              name="userName"
              value={formik.values.userName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-100"
            />
          </Form.Group>

          <Form.Group className="mb-3 w-100" controlId="email">
            <Form.Label className="text-muted">Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-100"
            />
          </Form.Group>

          <Form.Group className="mb-3 w-100" controlId="password">
            <Form.Label className="text-muted">Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-100"
            />
          </Form.Group>

          <Button type="submit" className="w-100 custom-login-btn text-center">
            Create Account
          </Button>

          <p className="mt-3 text-center">
            Already have an account? <Link to="/user/login" className="click">Login here</Link>
          </p>
        </Form>
      </div>
    </Container>
  );
};
