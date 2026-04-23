import { useEffect, useState } from "react";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { Modal, Button } from "react-bootstrap";
import { toast } from "react-toastify";

export default function ViewRequest() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeRequest, setActiveRequest] = useState(null);
  const [processing, setProcessing] = useState(false);

  const fetchRequests = () => {
    setLoading(true);
    axios
      .post("http://localhost:7000/apis/request/pagination", {
        pageno: 1,
        limit: 20,
      })
      .then((res) => {
        if (res.data.success) {
          setRequests(res.data.data);
        } else {
          toast.error(res.data.message || "Failed to fetch requests");
        }
      })
      .catch((err) => {
        toast.error("Error fetching requests: " + err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusUpdate = (status) => {
    if (!activeRequest?._id) return;
    setProcessing(true);

    axios
      .post("http://localhost:7000/apis/request/statusupdate", {
        _id: activeRequest._id,
        status: status,
      })
      .then((res) => {
        if (res.data.success) {
          toast.success(`Request ${status === "active" ? "accepted" : "rejected"} successfully`);
          setShowModal(false);
          fetchRequests();
        } else {
          toast.error(res.data.message || "Failed to update request");
        }
      })
      .catch((err) => {
        toast.error("Error updating status: " + err.message);
      })
      .finally(() => setProcessing(false));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffaf5", padding: "60px 0" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark">Student Book Requests</h2>
        </div>

        {loading ? (
          <div className="text-center">
            <DotLoader color="#FDC800" />
          </div>
        ) : (
          <div className="row g-4">
            {requests.length > 0 ? (
              requests.map((item) => (
                <div className="col-md-6 col-lg-4" key={item._id}>
                  <div className="card shadow-sm h-100" style={{ borderRadius: "16px" }}>
                    <div className="card-body text-center d-flex flex-column">
                      <h5 className="fw-bold mb-2">{item.book || "No Book Title"}</h5>
                      <p className="mb-1">
                        <strong>Requested By:</strong>{" "}
                        {item.userId?.username
                          ? `${item.userId.username} (${item.userId.email})`
                          : item.userId?.email || "N/A"}
                      </p>
                      <p className="mb-2">
                        <strong>Status:</strong>{" "}
                        <span
                          className={`badge ${
                            item.status === "active"
                              ? "bg-success"
                              : item.status === "inactive"
                              ? "bg-danger"
                              : "bg-secondary"
                          }`}
                        >
                          {item.status}
                        </span>
                      </p>
                      <button
                        className="btn btn-outline-primary mt-auto"
                        onClick={() => {
                          setActiveRequest(item);
                          setShowModal(true);
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted">No requests found.</div>
            )}
          </div>
        )}
      </div>

      {/* Modal for Request Details and Actions */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Request Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {activeRequest ? (
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>Requested By:</strong>{" "}
                {activeRequest.userId?.username
                  ? `${activeRequest.userId.username} (${activeRequest.userId.email})`
                  : activeRequest.userId?.email || "N/A"}
              </li>
              <li className="list-group-item">
                <strong>Book Title:</strong> {activeRequest.book || "N/A"}
              </li>
              <li className="list-group-item">
                <strong>Status:</strong>{" "}
                <span
                  className={`badge ${
                    activeRequest.status === "active"
                      ? "bg-success"
                      : activeRequest.status === "inactive"
                      ? "bg-danger"
                      : "bg-secondary"
                  }`}
                >
                  {activeRequest.status}
                </span>
              </li>
              <li className="list-group-item">
                <strong>Auto ID:</strong> {activeRequest.autoId || "N/A"}
              </li>
              <li className="list-group-item">
                <strong>Created At:</strong>{" "}
                {new Date(activeRequest.created_at).toLocaleString() || "N/A"}
              </li>
            </ul>
          ) : (
            <p className="text-muted">No details available.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="success"
            onClick={() => handleStatusUpdate("active")}
            disabled={processing || activeRequest?.status === "active"}
          >
            Accept
          </Button>
          <Button
            variant="danger"
            onClick={() => handleStatusUpdate("inactive")}
            disabled={processing || activeRequest?.status === "inactive"}
          >
            Reject
          </Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
