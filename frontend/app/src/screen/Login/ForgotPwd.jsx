import { useFormik } from "formik";
import { Form, Container, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import axios from "axios";

export const ForgotPasswd = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: yup.object({
      email: yup.string().email("Invalid email address").required("Email is required"),
    }),

    onSubmit: async (values) => {
      const toastId = toast.loading("Sending OTP...", {
        style: {
          backgroundColor: "#e8efff", 
          color: "#5f6fff",
          fontWeight: "500",
        },
      });

      try {
        const response = await axios.post("http://localhost:3005/send-otp", {
          email: values.email,
        });

        toast.update(toastId, {
          render: response.data.message,
          type: "success",
          isLoading: false,
          autoClose: 2000,
           style: {}
        });

        localStorage.setItem("resetEmail", values.email);

        setTimeout(() => {
          navigate("/verify-otp");
        }, 3000);
      } catch (error) {
        toast.update(toastId, {
          render: error.response?.data?.message || "Failed to send OTP",
          type: "error",
          isLoading: false,
          autoClose: 3000,
           style: {}
        });
        console.error("Error sending OTP:", error);
      }
    },
  });

  return (
    <Container
      className="bg-light shadow rounded mt-5"
      style={{ width: "400px", height: "250px" }}
    >
      <h3 className="mb-4" style={{ color: "#5f6fff", textAlign: "center" }}>
        Forgot Password
      </h3>
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group controlId="email">
          <Form.Label className="mb-2 ml-2">Enter your registered email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            placeholder="Enter email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            isInvalid={formik.touched.email && !!formik.errors.email}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="error-text">{formik.errors.email}</div>
          )}
        </Form.Group>

        <Button
          type="submit"
          className="mt-4 px-3 w-50 text-center d-block mx-auto"
          style={{ backgroundColor: "#5f6fff" }}
        >
          Send OTP
        </Button>
      </Form>
    </Container>
  );
};
