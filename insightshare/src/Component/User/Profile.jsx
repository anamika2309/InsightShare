import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import apiServices from "../services/ApiServices";

const Profile = () => {
  const navigate = useNavigate();
  const userId = sessionStorage.getItem("userId");
  const [student, setStudent] = useState(null);

  useEffect(() => {
    if (!userId) {
      console.log("❌ No userId found in sessionStorage");
      return;
    }

    apiServices
      .getsingleStudent({ _id: userId })
      .then((res) => {
        if (res.data?.success) {
          setStudent(res.data.data);
        } else {
          console.log("❌ API response unsuccessful", res.data);
        }
      })
      .catch((err) => {
        console.error("❌ Error fetching student:", err);
      });
  }, [userId]);

  return (
    <div style={{ background: "#f7faff", minHeight: "100vh", paddingTop: "60px" }}>
      {/* Top Section */}
      <div
        className="text-center text-white py-4 mb-5"
        style={{
          background: "linear-gradient(to right, #ffe259, #ffa751))",
          borderBottomLeftRadius: "40px",
          borderBottomRightRadius: "40px",
        }}
      >
        <h2 className="fw-bold">👤 My Profile</h2>
        <p>View and manage your personal information</p>
      </div>

      {/* Profile Card */}
      <div className="container d-flex justify-content-center">
        <div
          className="bg-white shadow p-4 rounded"
          style={{ maxWidth: "420px", width: "100%", borderRadius: "16px" }}
        >
          <div className="text-center mb-4">
            <div
              className="mx-auto"
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #0d6efd",
                backgroundColor: "#e9ecef",
              }}
            >
              {student?.profileimage ? (
                <img
                  src={student.profileimage}
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="d-flex align-items-center justify-content-center h-100 text-secondary"
                  style={{ fontWeight: "bold" }}
                >
                  No Image
                </div>
              )}
            </div>
          </div>

          <div className="mb-3">
            <p className="mb-2">
              <strong>👤 Name:</strong> {student?.student_name || "-"}
            </p>
            <p className="mb-2">
              <strong>📧 Email:</strong> {student?.email || student?.user_id?.email || "-"}
            </p>
            <p className="mb-0">
              <strong>📞 Contact:</strong> {student?.contact || "-"}
            </p>
          </div>

          <div className="d-flex justify-content-between mt-4">
            {student?._id && (
              <Link to={`/updateprofile/${student._id}`}>
                <button className="btn btn-outline-primary btn-sm w-100 me-2">
                  ✏️ Update
                </button>
              </Link>
            )}
            {student?._id && (
              <Link to={`/changepassword/${student._id}`}>
                <button className="btn btn-outline-danger btn-sm w-100 ms-2">
                  🔒 Password
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
