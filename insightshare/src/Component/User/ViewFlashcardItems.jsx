import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";

export default function ViewFlashcardItems() {
  const { courseId, subjectId } = useParams();
  const [items, setItems] = useState([]);
  const [showAnswers, setShowAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [pageno, setPageno] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [subjectName, setSubjectName] = useState("");
  const LIMIT = 9;

  const fetchFlashcardItems = () => {
    setLoading(true);
    axios
      .post("http://localhost:7000/apis/flashitem/pagination", {
        limit: LIMIT,
        pageno,
      })
      .then((res) => {
        if (res.data.success) {
          const filtered = res.data.data.filter(
            (item) =>
              item.status === true &&
              item.flashcard_id?.subjectId?._id === subjectId &&
              item.flashcard_id?.subjectId?.courseId?._id === courseId
          );
          setItems(filtered);
          setTotalPages(Math.ceil(res.data.total / LIMIT));
          if (filtered.length > 0) {
            setSubjectName(filtered[0]?.flashcard_id?.subjectId?.name || "");
          }
        } else {
          toast.error(res.data.message || "Failed to fetch flashcard items");
        }
      })
      .catch(() => toast.error("Server error while fetching flashcards"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFlashcardItems();
  }, [pageno, courseId, subjectId]);

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={{ padding: "60px 0", background: "#fdfdfd", minHeight: "100vh" }}>
      <div className="container">
        <h2 className="mb-2 text-center fw-bold">Flashcards</h2>
        {subjectName && (
          <h5 className="text-center text-muted mb-4">
            Subject: <span className="text-dark">{subjectName}</span>
          </h5>
        )}

        {loading ? (
          <div className="text-center mt-5">
            <DotLoader color="#FDC800" />
          </div>
        ) : items.length > 0 ? (
          <>
            <div className="row g-4">
              {items.map((item) => (
                <div className="col-md-4 col-sm-6" key={item._id}>
                  <div
                    className="card shadow-sm p-3 d-flex flex-column justify-content-between"
                    style={{
                      minHeight: "220px",
                      borderRadius: "10px",
                      backgroundColor: "#fff8e1",
                    }}
                  >
                    <div>
                      <h6 className="text-dark fw-bold mb-2">Question:</h6>
                      <p className="text-secondary">{item.question}</p>
                      {showAnswers[item._id] && (
                        <>
                          <h6 className="text-dark fw-bold mt-3">Answer:</h6>
                          <p className="text-success">{item.answer}</p>
                        </>
                      )}
                    </div>
                    <button
                      className="btn btn-sm btn-outline-primary mt-2"
                      onClick={() => toggleAnswer(item._id)}
                    >
                      {showAnswers[item._id] ? "Hide Answer" : "Show Answer"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <ResponsivePagination
                  current={pageno}
                  total={totalPages}
                  onPageChange={setPageno}
                />
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-muted mt-4">
            No flashcards found for this subject.
          </div>
        )}

        <div className="text-center mt-5">
          <Link
            to={`/viewsubject/${courseId}`}
            className="btn btn-outline-secondary"
          >
            ⬅ Back to Subjects
          </Link>
        </div>
      </div>
    </div>
  );
}
