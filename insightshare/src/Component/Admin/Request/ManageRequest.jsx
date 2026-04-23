import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import ApiServices from "../../services/ApiServices";
import Switch from "react-switch";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";

export default function ManageRequest() {
  const [load, setLoad] = useState(false);
  const [requests, setRequests] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [pageno, setCurrentPage] = useState(1);
  const LIMIT = 10;

  const fetchRequests = () => {
    setLoad(true);
    const addedById = sessionStorage.getItem("userId");
    ApiServices.RequestPagination({ limit: LIMIT, pageno, addedById })
      .then((res) => {
        if (res.data.success) {
          setRequests(res.data.data);
          setTotalPages(Math.ceil(res.data.total / LIMIT));
        } else {
          toast.error(res.data.message || "Failed to load requests");
        }
      })
      .catch((err) => toast.error(err.message || "Error fetching requests"))
      .finally(() => setLoad(false));
  };

  useEffect(() => {
    fetchRequests();
  }, [pageno]);

  const changeRequestStatus = (_id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    Swal.fire({
      title: "Are you sure?",
      text: `You want to change the status to ${newStatus}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: `Yes, change it!`,
    }).then((result) => {
      if (result.isConfirmed) {
        ApiServices.UpdateRequestStatus({ _id, status: newStatus })
          .then((res) => {
            if (res.data.success) {
              Swal.fire("Updated!", "Status changed successfully.", "success");
              fetchRequests();
            } else {
              toast.error(res.data.message || "Failed to update status");
            }
          })
          .catch((err) => toast.error(err.message || "Error updating status"));
      }
    });
  };

  return (
    <>
      {load ? (
        <DotLoader
          color="#FDC800"
          size={50}
          cssOverride={{ display: "block", margin: "0 auto" }}
        />
      ) : (
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
            padding: "60px 0",
          }}
        >
          <div className="container">
            <div
              className="rounded shadow-lg p-4"
              style={{
                background: "rgba(237, 241, 191, 0.85)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="text-center mb-4">
                <h2
                  className="fw-bold"
                  style={{
                    color: "#333",
                    borderBottom: "2px solid #FDC800",
                    display: "inline-block",
                    paddingBottom: "5px",
                  }}
                >
                  Manage Requests
                </h2>
              </div>

              <div className="table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead style={{ backgroundColor: "#FDC800", color: "white" }}>
                    <tr>
                      <th>S.No</th>
                      <th>Requested By</th>
                      <th>Book</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.length > 0 ? (
                      requests.map((req, index) => (
                        <tr key={req._id}>
                          <td>{(pageno - 1) * LIMIT + index + 1}</td>
                          <td>
                            {req.userId?.username
                              ? `${req.userId.username} (${req.userId.email})`
                              : req.userId?.email || "N/A"}
                          </td>
                          <td>{req.book || "N/A"}</td>
                          <td>
                            <span
                              className={`badge ${
                                req.status === "active"
                                  ? "bg-success"
                                  : req.status === "inactive"
                                  ? "bg-danger"
                                  : "bg-secondary"
                              }`}
                            >
                              {req.status}
                            </span>
                          </td>
                          <td>
                            <Link
                              to={`/admin/edit/request/${req._id}`}
                              className="btn btn-sm btn-outline-primary me-2"
                            >
                              <i className="fa fa-edit"></i>
                            </Link>
                            <Switch
                              checked={req.status === "active"}
                              onChange={() =>
                                changeRequestStatus(req._id, req.status)
                              }
                              onColor="#00d084"
                              offColor="#d9534f"
                              height={20}
                              width={40}
                              uncheckedIcon={false}
                              checkedIcon={false}
                            />
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5}>No requests found.</td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={5}>
                        <div className="d-flex justify-content-center mt-3">
                          <ResponsivePagination
                            current={pageno}
                            total={totalPages}
                            onPageChange={setCurrentPage}
                          />
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
