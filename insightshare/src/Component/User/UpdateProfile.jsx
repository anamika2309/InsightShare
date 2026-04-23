import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiServices from "../services/ApiServices";

const UpdateProfile = () => {
  const { id } = useParams(); // student _id
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_name: "",
    contact: "",
    profileimage: null,
  });

  useEffect(() => {
    if (!id) return;
    apiServices.getsingleStudent({ _id: id })
      .then((res) => {
        if (res.data.success) {
          const student = res.data.data;
          setFormData({
            student_name: student.student_name || "",
            contact: student.contact || "",
            profileimage: null, // file input
          });
        }
      })
      .catch((err) => {
        console.error("Error loading student profile", err);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileimage") {
      setFormData((prev) => ({ ...prev, profileimage: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("_id", id);
    data.append("student_name", formData.student_name);
    data.append("contact", formData.contact);
    if (formData.profileimage) {
      data.append("profileimage", formData.profileimage);
    }

    apiServices.updateStudent(data)
      .then((res) => {
        if (res.data.success) {
          alert("Profile updated!");
          navigate("/profile");
        } else {
          alert("Failed to update profile.");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary mb-4">Update Your Profile</h2>
      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "400px" }}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="student_name"
            value={formData.student_name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label>Contact</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label>Profile Image</label>
          <input
            type="file"
            name="profileimage"
            accept="image/*"
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-success w-100">Update</button>
      </form>
    </div>
  );
};

export default UpdateProfile;
