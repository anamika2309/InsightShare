import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { DotLoader } from "react-spinners";
import ApiServices from "../../services/ApiServices";

export default function AddRequest() {
  const [book, setBook] = useState("");
  const [userId, setUserId] = useState("");
  const [users, setUsers] = useState([]);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await ApiServices.AllStudent({ status: true });
      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to load users");
      }
    } catch (err) {
      toast.error("Error loading users");
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!book || !userId) return toast.error("Please enter book name and select a user.");

    setLoad(true);

    const data = {
      book,
      userId,
      addedById: sessionStorage.getItem("admin_id") || sessionStorage.getItem("user_id"),
    };

    try {
      const res = await ApiServices.AddRequest(data);
      if (res.data.success) {
        toast.success(res.data.message || "Request added successfully");
        setBook("");
        setUserId("");
      } else {
        toast.error(res.data.message || "Request failed");
      }
    } catch (err) {
      toast.error(err.message || "Request failed");
      console.error(err);
    } finally {
      setLoad(false);
    }
  };

  return (
    <div className="container py-5">
      <h3 className="text-center text-primary mb-4 fw-bold">Add Book Request</h3>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded">
            <div className="mb-3">
              <label className="form-label fw-semibold">Book Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter book name"
                value={book}
                onChange={(e) => setBook(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Select User</label>
              <select
                className="form-select"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
              >
                <option value="">-- Choose User --</option>
                {users.map((student) => (
                  <option key={student._id} value={student.user_id?._id}>
                    {student.user_id?.username
                      ? `${student.user_id.username} (${student.user_id.email})`
                      : student.user_id?.email || "Unnamed"}
                  </option>
                ))}
              </select>
            </div>

            {load ? (
              <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={40} />
            ) : (
              <button type="submit" className="btn btn-primary w-100 fw-bold">
                Submit Request
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
