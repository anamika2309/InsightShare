import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";
import Switch from "react-switch";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";

export default function ManageFlashcard() {
  const [load, setLoad] = useState(false);
  const [flashcards, setFlashcards] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const LIMIT = 10;

  const fetchFlashcards = () => {
    setLoad(true);
    axios
      .post("http://localhost:7000/apis/flashcard/pagination", {
        limit: LIMIT,
        pageno: currentPage,
      })
      .then((res) => {
        if (res.data.success) {
          setFlashcards(res.data.data);
          setTotalPages(Math.ceil(res.data.total / LIMIT));
        } else {
          toast.error(res.data.message || "Failed to load flashcards");
        }
      })
      .catch((err) => toast.error(err?.message || "Server error"))
      .finally(() => setLoad(false));
  };

  useEffect(() => {
    fetchFlashcards();
  }, [currentPage]);

  const changeStatus = (_id, status) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You want to ${status ? "disable" : "enable"} this flashcard?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: `Yes, ${status ? "disable" : "enable"} it`,
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post("http://localhost:7000/apis/flashcard/statusupdate", {
            _id,
            status: !status,
          })
          .then((res) => {
            if (res.data.success) {
              Swal.fire("Updated!", "Status changed successfully.", "success");
              fetchFlashcards();
            } else {
              toast.error(res.data.message);
            }
          })
          .catch((err) => toast.error(err?.message));
      }
    });
  };

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} />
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
                  Manage Flashcards
                </h2>
              </div>

              <div className="table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead style={{ backgroundColor: "#FDC800", color: "white" }}>
                    <tr>
                      <th>S.No</th>
                      <th>Title</th>
                      <th>Subject</th>
                      <th>Public</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flashcards.length > 0 ? (
                      flashcards.map((el, index) => (
                        <tr key={el._id}>
                          <td>{(currentPage - 1) * LIMIT + index + 1}</td>
                          <td>{el?.title}</td>
                          <td>{el?.subject_id?.subject_name || "N/A"}</td>
                          <td>{el?.isPublic ? "Yes" : "No"}</td>
                          <td>
                            <Link
                              to={`/admin/edit/flashcard/${el._id}`}
                              className="btn btn-sm btn-outline-primary me-2"
                            >
                              <i className="fa fa-edit"></i>
                            </Link>
                            <Switch
                              checked={el?.status}
                              onChange={() => changeStatus(el._id, el?.status)}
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
                        <td colSpan="5" className="text-muted">
                          No flashcards found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={5}>
                        <div className="d-flex justify-content-center mt-3">
                          <ResponsivePagination
                            current={currentPage}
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
