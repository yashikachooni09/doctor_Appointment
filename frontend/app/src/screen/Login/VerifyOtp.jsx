import { Container, Form, Button } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const VerifyOtp = () => {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      otp: ""
    },
    validationSchema: Yup.object({
      otp: Yup.string()
        .required("OTP is required")
        .matches(/^[0-9]{6}$/, "OTP must be 6 digits")
    }),
    onSubmit: async(values) => {
        try{
      const response = await axios.post("http://localhost:3005/verify-otp",{
       email: localStorage.getItem("resetEmail"),
       otp : values.otp
      })
      toast.success(response.data.message);
      setTimeout(()=>{
      navigate("/reset-password");
      },3000)
    }
    catch(e)
    {
    toast.error(e.response?.data?.message || "OTP verification failed.");    }
    }
  });

  return (
    <Container className="bg-light shadow p-4 rounded" style={{ maxWidth: "400px", marginTop: "50px" }}>
      <h3 className="mb-4" style={{ color: "#5f6fff", textAlign: "center" }}>Verify OTP</h3>
      
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group>
          <Form.Label>Enter the OTP sent to your email</Form.Label>
          <Form.Control
            type="text"
            name="otp"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            value={formik.values.otp}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.otp && !!formik.errors.otp}
            className="text-center"
          />
          {formik.touched.otp && formik.errors.otp && (
            <div className="error-text text-danger">{formik.errors.otp}</div>
          )}
        </Form.Group>

        <Button
          type="submit"
          className="mt-4 px-3 w-50 text-center d-block mx-auto"
          style={{ backgroundColor: "#5f6fff" }}
        >
          Verify OTP
        </Button>
      </Form>
    </Container>
  );
};
