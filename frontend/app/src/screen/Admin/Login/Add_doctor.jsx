import React, { useState } from 'react';
import { Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaPen } from 'react-icons/fa';
import { assets } from '../../../assets';
import { Sidebar } from './Sidebar';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export const AddDoctor = () => {
  const [previewImage, setPreviewImage] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      speciality: '',
      degree: '',
      experience: '',
      phoneNumber: '',
      fees: '',
      address: '',
      about: '',
      image: null,
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .matches(/^[a-zA-Z\s.]+$/, "Only alphabets are allowed")
        .required("Name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required")
        .matches(
    /^[a-zA-Z0-9._%+-]+@(gmail|yahoo|hotmail|outlook)\.com$/,
    "Only Gmail, Yahoo, Hotmail, or Outlook emails are allowed"
  ),
        
      password: Yup.string()
        .min(6, "Minimum 6 characters required")
        .required("Password is required"),
      speciality: Yup.string().required("Speciality is required"),
      degree: Yup.string().required("Degree is required"),
      experience: Yup.number()
        .min(0, "Invalid experience")
        .required("Experience is required"),
      phoneNumber: Yup.string()
        .matches(/^\d{10}$/, "Phone number must be 10 digits")
        .required("Phone number is required"),
      fees: Yup.number().positive("Invalid fee").required("Fees required"),
      address: Yup.string().required("Address is required"),
      about: Yup.string().required("About doctor is required"),
      image: Yup.mixed().required("Image is required"),
    }),
    validateOnBlur: true,
    onSubmit: async (values, { resetForm }) => {
      try {
        const formData = new FormData();
        Object.keys(values).forEach((key) => {
          formData.append(key, values[key]);
        });

        const res = await axios.post("http://localhost:3005/admin/add-doctor", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        toast.success("Doctor added successfully!");
        resetForm();
        setPreviewImage(null);
        document.getElementById("fileInput").value = "";
      } catch (error) {
        console.error(error);
        toast.error("Failed to add doctor");
      }
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      formik.setFieldValue("image", file);
    }
  };

  return (
    <div style={{ display: 'flex', backgroundColor: '#f4f7fe', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '2rem' }}>
        <Card className="p-4 shadow-sm border-0">
          <h3 className="text-center mb-4" style={{ color: '#5f6fff', fontWeight: '600' }}>
            Add New Doctor
          </h3>

          <Row className="justify-content-center mb-4">
            <Col xs="auto" className="position-relative">
              <img
                src={previewImage || assets.user_icon}
                alt="Doctor"
                className="rounded-circle shadow"
                style={{ width: '130px', height: '130px', objectFit: 'cover', border: '3px solid #5f6fff' }}
              />
              <label
                htmlFor="fileInput"
                className="position-absolute bottom-0 end-0 p-2 bg-white rounded-circle shadow"
                style={{ cursor: 'pointer' }}
              >
                <FaPen color="#5f6fff" />
              </label>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
              {formik.touched.image && formik.errors.image && (
                <div className="text-danger text-center">{formik.errors.image}</div>
              )}
            </Col>
          </Row>

          <Form onSubmit={formik.handleSubmit} encType="multipart/form-data">
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.name && !!formik.errors.name}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.name}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.email && !!formik.errors.email}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Speciality</Form.Label>
                  <Form.Select
                    name="speciality"
                    value={formik.values.speciality}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.speciality && !!formik.errors.speciality}
                  >
                    <option value="">-- Select Speciality --</option>
                    <option value="General Physician">General Physician</option>
                    <option value="Gynecologist">Gynecologist</option>
                    <option value="Dermatologist">Dermatologist</option>
                    <option value="Pediatricians">Pediatricians</option>
                    <option value="Neurologist">Neurologist</option>
                    <option value="Gastroenterologist">Gastroenterologist</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">{formik.errors.speciality}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Degree</Form.Label>
                  <Form.Control
                    type="text"
                    name="degree"
                    value={formik.values.degree}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.degree && !!formik.errors.degree}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.degree}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.password && !!formik.errors.password}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.password}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Experience</Form.Label>
                  <Form.Control
                    type="number"
                    name="experience"
                    value={formik.values.experience}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.experience && !!formik.errors.experience}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.experience}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="phoneNumber"
                    maxLength={10}
                    value={formik.values.phoneNumber}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.phoneNumber && !!formik.errors.phoneNumber}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.phoneNumber}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Fees</Form.Label>
                  <Form.Control
                    type="number"
                    name="fees"
                    value={formik.values.fees}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.fees && !!formik.errors.fees}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.fees}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={formik.values.address}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.address && !!formik.errors.address}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.address}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>About Doctor</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="about"
                    value={formik.values.about}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={formik.touched.about && !!formik.errors.about}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.about}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <div className="text-end">
              <Button
                type="submit"
                variant="primary"
                style={{ backgroundColor: '#5f6fff', borderColor: '#5f6fff', borderRadius: '25px', padding: '10px 30px' }}
              >
                Add Doctor
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};






