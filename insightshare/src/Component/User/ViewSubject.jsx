import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ViewSubject() {
  const { courseId } = useParams();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubjects = () => {
    setLoading(true);
    axios
      .post("http://localhost:7000/apis/subject/pagination", {
        limit: 1000,
        pageno: 1,
      })
      .then((res) => {
        if (res.data.success) {
          const filtered = res.data.data.filter(
            (subject) =>
              subject.courseId?._id === courseId && subject.status === true
          );
          setSubjects(filtered);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSubjects();
  }, [courseId]);

  return (
    <div style={{ minHeight: "100vh", background: "#fdfdfd", paddingBottom: "60px" }}>
      {/* Header Section */}
      <div
        style={{
          padding: "60px 20px 40px",
          background: "linear-gradient(to right, #ffe259, #ffa751)",
          borderBottomLeftRadius: "50px",
          borderBottomRightRadius: "50px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#222",
            marginBottom: "10px",
          }}
        >
          Subjects in this Course
        </h1>
        <p style={{ color: "#333", fontSize: "1rem" }}>
          Discover all available subjects under this course.
        </p>
      </div>

      <div className="container" style={{ marginTop: "40px" }}>
        {loading ? (
          <div className="text-center">
            <DotLoader color="#FDC800" />
          </div>
        ) : subjects.length > 0 ? (
          <div className="row g-4">
            {subjects.map((subject) => (
              <div className="col-md-4 col-sm-6" key={subject._id}>
                <div
                  className="card shadow-sm h-100"
                  style={{
                    borderRadius: "16px",
                    transition: "transform 0.3s",
                  }}
                >
                  {subject.subject_logo ? (
                    <img
                      src={subject.subject_logo}
                      alt={subject.subject_name}
                      className="card-img-top"
                      style={{
                        height: "180px",
                        objectFit: "contain",
                        padding: "10px",
                        backgroundColor: "#f8f9fa",
                        borderTopLeftRadius: "16px",
                        borderTopRightRadius: "16px",
                      }}
                    />
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center bg-light"
                      style={{
                        height: "180px",
                        borderTopLeftRadius: "16px",
                        borderTopRightRadius: "16px",
                        fontSize: "1.1rem",
                        color: "#aaa",
                      }}
                    >
                      No Logo
                    </div>
                  )}
                  <div className="card-body text-center">
                    <h5 className="fw-semibold mb-2">{subject.subject_name}</h5>
                    <Link
                      to={`/viewmaterial/${courseId}/${subject._id}`}
                      className="btn btn-warning btn-sm px-4"
                    >
                      View Materials
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted fs-5 mt-4">
            No subjects found for this course.
          </div>
        )}

        {/* Back to Courses Button */}
        <div className="text-center mt-5">
          <Link
            to="/"
            className="btn btn-outline-secondary"
            style={{ borderRadius: "30px", padding: "8px 20px" }}
          >
            ⬅ Back to Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
