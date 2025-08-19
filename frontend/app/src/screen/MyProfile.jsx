import { useState, useEffect } from "react";
import { Form, Container, Row, Col, Button } from "react-bootstrap";
import { assets } from "../assets";
import axios from "axios";
import { toast } from "react-toastify";

export const MyProfile = () => {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    dob: "",
    age: "",
    profileImage: "",
  });

  // Calculate Age from DOB
  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Fetch Profile on Page Load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3005/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = res.data;
        setProfile({
          ...data,
          age: calculateAge(data.dob),
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, []);

  // Handle Save Profile
  const handleSave = async (e) => {
    e.preventDefault();
    if (editMode) {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.put(
          "http://localhost:3005/update-profile",
          profile,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        toast.success(res.data.message || "Profile updated successfully");
      } catch (err) {
        console.error("Update failed:", err);
        toast.error("Failed to update profile");
      }
    }
    setEditMode((prev) => !prev);
  };

  // Handle Profile Image Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        "http://localhost:3005/upload-profile-image",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.imageURL) {
        setProfile((prev) => ({
          ...prev,
          profileImage: res.data.imageURL,
        }));
        toast.success("Image uploaded successfully");
      }
    } catch (err) {
      console.error("Image upload error:", err);
      toast.error("Failed to upload image");
    }
  };

  return (
    <Container
      className="bg-light p-4 rounded shadow border"
      style={{ maxWidth: "700px" }}
    >
      <Row>
        {/* Left Section - Image */}
        <Col md={4} className="text-center">
          <h3 style={{ color: "rgb(95, 111, 255)", marginLeft: "-32px" }}>
            User Profile
          </h3>

          <img
            src={profile.profileImage || assets.user_icon}
            alt="Profile"
            style={{
              borderRadius: "50%",
              height: "100px",
              width: "100px",
              marginTop: "30px",
              border: "2px solid white",
              objectFit: "cover",
              cursor: "pointer",
            }}
            onClick={() =>
              document.getElementById("profileImageInput").click()
            }
          />

          <input
            type="file"
            id="profileImageInput"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleImageUpload}
          />

          <p>
            <span
              style={{
                color: "rgb(95, 111, 255)",
                marginLeft: "-95px",
              }}
            >
              {profile.name}
            </span>
          </p>
        </Col>

        {/* Right Section - Form */}
        <Col md={8}>
          <Form>
            <p className="fw-bold mt-2">CONTACT INFORMATION</p>

            {/* Email */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Email:
              </Form.Label>
              <Col sm="8">
                <Form.Control
                  type="email"
                  value={profile.email || ""}
                  readOnly={!editMode}
                  placeholder="abc@example.com"
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  style={{
                    color: !editMode ? "rgb(95, 111, 255)" : "black",
                    backgroundColor: "transparent",
                    border: editMode ? "1px solid #ccc" : "none",
                  }}
                />
              </Col>
            </Form.Group>

            {/* Phone */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Phone No.:
              </Form.Label>
              <Col sm="8">
                <Form.Control
                  type="text"
                  maxLength={10}
                  value={profile.phone || ""}
                  readOnly={!editMode}
                  placeholder="1234567890"
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                />
              </Col>
            </Form.Group>

            {/* Address */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Address:
              </Form.Label>
              <Col sm="8">
                <Form.Control
                  type="text"
                  value={profile.address || ""}
                  readOnly={!editMode}
                  placeholder="123 Street Name, City"
                  onChange={(e) =>
                    setProfile({ ...profile, address: e.target.value })
                  }
                />
              </Col>
            </Form.Group>

            <p className="fw-bold mt-3">BASIC INFORMATION</p>

            {/* Gender */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Gender:
              </Form.Label>
              <Col sm="8">
                <Form.Select
                  value={profile.gender || ""}
                  disabled={!editMode}
                  onChange={(e) =>
                    setProfile({ ...profile, gender: e.target.value })
                  }
                >
                  <option value="">Not Selected</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </Form.Select>
              </Col>
            </Form.Group>

            {/* DOB */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Birth Date:
              </Form.Label>
              <Col sm="8">
                <Form.Control
                  type="date"
                  value={profile.dob || ""}
                  readOnly={!editMode}
                  onChange={(e) => {
                    const dob = e.target.value;
                    setProfile({
                      ...profile,
                      dob,
                      age: calculateAge(dob),
                    });
                  }}
                />
              </Col>
            </Form.Group>

            {/* Age */}
            <Form.Group as={Row} className="mb-2">
              <Form.Label column sm="4">
                Age:
              </Form.Label>
              <Col sm="8">
                <Form.Control
                  type="number"
                  min={0}
                  value={profile.age || ""}
                  readOnly={!editMode}
                  onChange={(e) =>
                    setProfile({ ...profile, age: e.target.value })
                  }
                />
              </Col>
            </Form.Group>

            {/* Save/Edit Button */}
            <div className="text-center mt-4">
              <Button
                className="w-50"
                style={{ backgroundColor: "rgb(95, 111, 255)" }}
                onClick={handleSave}
              >
                {editMode ? "Save" : "Edit"}
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};
