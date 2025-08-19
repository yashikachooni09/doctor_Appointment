import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useFormik } from 'formik';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import axios from "axios";

export const Login = () => {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .required("Email is required")
                .email("Invalid email address"),
            password: Yup.string()
                .required("Password is required")
                .min(6, 'Password must be at least 6 characters')
        }),
        validateOnChange: true,
        validateOnBlur: false,

        onSubmit: async (values) => {
            try {
                const res = await axios.post("http://localhost:3005/login", {
                    email: values.email,
                    password: values.password
                });

                toast.success(res.data.message || "Login successful!");
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("isLogin","true");
                 localStorage.setItem("userId", res.data.user._id);
                navigate("/");
            } catch (error) {
                const msg = error.response?.data?.message || "Something went wrong";
                toast.error(msg);
            }
        }
    });

    return (
        <Container fluid className="login-container d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
            <Row className="w-100 justify-content-center -mt-3">
                <Col xs={10} sm={8} md={6} lg={4}> 
                    <div className="login-box">
                        <h2 className="mb-3 text-muted">Login</h2>
                        <p className="mb-4 text-muted">Please log in to book appointment</p>

                        <Form onSubmit={formik.handleSubmit}>
                            <Form.Group className="mb-3 w-100" controlId="email">  
                                <Form.Label className='text-muted'>Email</Form.Label><br/>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-100"  
                                />
                                {(formik.touched.email || formik.submitCount > 0) && formik.errors.email && (
                                    <div className="error-text">{formik.errors.email}</div>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-2 w-100" controlId="password"> 
                                <Form.Label className='text-muted'>Password</Form.Label><br/>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-100"  
                                />
                                {(formik.touched.password || formik.submitCount > 0) && formik.errors.password && (
                                    <div className="error-text">{formik.errors.password}</div>
                                )}
                            </Form.Group>

                            <div className="text-end mb-3">
                                <Link to="/forgot-password" className="click">Forgot Password?</Link>
                            </div>

                            <Button type="submit" className="w-100 custom-login-btn text-center">
                                Login
                            </Button>

                            <p className="mt-3 text-center">
                                Create a new account? <Link to="/register" className='click'>Click here</Link>
                            </p>
                        </Form>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};
