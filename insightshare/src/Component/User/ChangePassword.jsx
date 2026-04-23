import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    oldpassword: "",
    newpassword: "",
    confirmpassword: "",
  });

  const [message, setMessage] = useState("");
  const [errorList, setErrorList] = useState([]);
  const [loading, setLoading] = useState(false);

  const user_id = sessionStorage.getItem("userId");
  const navigate = useNavigate(); // 👈 Initialize navigate

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setErrorList([]);

    try {
      const response = await axios.post("http://localhost:7000/apis/user/changepassword", {
        user_id,
        ...formData,
      });

      if (response.data.success) {
        alert("Password changed successfully."); // Optional: Toast or alert
        navigate("/profile"); // 👈 Redirect to profile
      } else {
        if (Array.isArray(response.data.message)) {
          setErrorList(response.data.message);
        } else {
          setMessage(response.data.message);
        }
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary mb-4">Change Your Password</h2>
      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "400px" }}>
        {message && <div className="alert alert-danger text-center">{message}</div>}

        {errorList.length > 0 && (
          <ul className="alert alert-danger">
            {errorList.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}

        <div className="mb-3">
          <label>Old Password</label>
          <input
            type="password"
            name="oldpassword"
            value={formData.oldpassword}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label>New Password</label>
          <input
            type="password"
            name="newpassword"
            value={formData.newpassword}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label>Confirm New Password</label>
          <input
            type="password"
            name="confirmpassword"
            value={formData.confirmpassword}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100" disabled={loading}>
          {loading ? "Changing..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;
