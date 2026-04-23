import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";
import Switch from "react-switch";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";

export default function ManageFlashcardItem() {
  const [load, setLoad] = useState(false);
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [pageno, setCurrentPage] = useState(1);
  const LIMIT = 10;

  const fetchFlashcardItems = () => {
    setLoad(true);
    axios
      .post("http://localhost:7000/apis/flashitem/pagination", {
        limit: LIMIT,
        pageno,
      })
      .then((res) => {
        if (res.data.success) {
          setItems(res.data.data);
          setTotalPages(Math.ceil(res.data.total / LIMIT));
        } else {
          toast.error(res.data.message || "Failed to fetch flashcard items");
        }
      })
      .catch((err) =>
        toast.error(err?.message || "Server error while fetching flashcard items")
      )
      .finally(() => setLoad(false));
  };

  useEffect(() => {
    fetchFlashcardItems();
  }, [pageno]);

  const changeStatusSubject = (_id, status) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You want to ${status ? "disable" : "enable"} this item?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: `Yes, ${status ? "disable" : "enable"} it`,
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post("http://localhost:7000/apis/flashitem/statusupdate", {
            _id,
            status: !status,
          })
          .then((res) => {
            if (res.data.success) {
              Swal.fire("Updated!", "Status changed successfully.", "success");
              fetchFlashcardItems();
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
                  Manage Flashcard Items
                </h2>
              </div>

              <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle text-center">
                  <thead style={{ backgroundColor: "#FDC800", color: "white" }}>
                    <tr>
                      <th>S.No</th>
                      <th>Flashcard</th>
                      <th>Question</th>
                      <th>Answer</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length > 0 ? (
                      items.map((el, index) => (
                        <tr key={el._id}>
                          <td>{(pageno - 1) * LIMIT + index + 1}</td>
                          <td>{el.flashCardId?.title || "N/A"}</td>
                          <td>{el.question}</td>
                          <td>{el.answer}</td>
                          <td>
                            <Link
                              to={`/edit/flashcarditem/${el._id}`}
                              className="btn btn-sm btn-outline-primary me-2"
                            >
                              <i className="fa fa-edit"></i>
                            </Link>
                            <Switch
                              checked={el?.status}
                              onChange={() => changeStatusSubject(el._id, el.status)}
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
                          No flashcard items found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                  {totalPages > 1 && (
                    <tfoot>
                      <tr>
                        <td colSpan="5">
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
                  )}
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
