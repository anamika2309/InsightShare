import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";
import Switch from "react-switch";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";

export default function ManagePlaylist() {
  const [load, setLoad] = useState(false);
  const [playlist, setPlaylist] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [pageno, setCurrentPage] = useState(1);
  const LIMIT = 10;

  const fetchPlaylist = () => {
    setLoad(true);
    axios
      .post("http://localhost:7000/apis/playlist/pagination", {
        limit: LIMIT,
        pageno,
      })
      .then((res) => {
        if (res.data.success) {
          setPlaylist(res.data.data);
          setTotalPages(Math.ceil(res.data.total / LIMIT));
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err?.message))
      .finally(() => setLoad(false));
  };

  useEffect(() => {
    fetchPlaylist();
  }, [pageno]);

  const changeStatusPlaylist = (_id, status) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: `Yes, ${status ? "disable" : "enable"} it`,
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post("http://localhost:7000/apis/playlist/statusupdate", {
            _id,
            status: !status,
          })
          .then((res) => {
            if (res.data.success) {
              Swal.fire({
                title: `${status ? "Disabled" : "Enabled"}!`,
                text: "Status changed successfully.",
                icon: "success",
              });
              fetchPlaylist();
            } else {
              toast.error(res.data.message);
            }
          })
          .catch((err) => toast.error(err.message));
      }
    });
  };

  return (
    <>
      {load ? (
        <DotLoader
          color="#FDC800"
          cssOverride={{ display: "block", margin: "0 auto" }}
          size={50}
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
                  Manage Playlists
                </h2>
              </div>

              <div className="table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead style={{ backgroundColor: "#FDC800", color: "white" }}>
                    <tr>
                      <th>S.No</th>
                      <th>Title</th>
                      <th>Video Links</th>
                      <th>Subject</th>
                      <th>Public</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {playlist?.length > 0 ? (
                      playlist.map((el, index) => (
                        <tr key={el._id}>
                          <td>{(pageno - 1) * LIMIT + index + 1}</td>
                          <td>{el.playlistTitle}</td>
                          <td>
                            {Array.isArray(el.videoLinks) && el.videoLinks.length > 0 ? (
                              <ul className="list-unstyled mb-0">
                                {el.videoLinks.map((link, idx) => (
                                  <li key={idx}>
                                    <a
                                      href={link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      style={{ wordBreak: "break-all", color: "#0d6efd" }}
                                    >
                                      Video {idx + 1}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted">No Links</span>
                            )}
                          </td>
                          <td>{el.subject_id?.subject_name || "N/A"}</td>
                          <td>
                            {el.isPublic ? (
                              <span className="badge bg-success">Yes</span>
                            ) : (
                              <span className="badge bg-secondary">No</span>
                            )}
                          </td>
                          <td>
                            <Link
                              to={`/edit/playlist/${el._id}`}
                              className="btn btn-sm btn-outline-primary me-2"
                            >
                              <i className="fa fa-edit"></i>
                            </Link>
                            <Switch
                              checked={el.status}
                              onChange={() => changeStatusPlaylist(el._id, el.status)}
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
                        <td colSpan={6}>No playlists found.</td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={6}>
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
