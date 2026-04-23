import { useEffect, useState } from "react";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import ApiServices from "../services/ApiServices";

export default function ViewCourse() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
   const [materialCount, setMaterialCount] = useState(0);
  const [playlistCount, setPlaylistCount] = useState(0);
  const [flashcardCount, setFlashcardCount] = useState(0)
  useEffect(() => {
    fetchCourses();

    const data = { customerId: sessionStorage.getItem("customerId") };
    ApiServices.AllMaterial(data).then((res) => {
      setMaterialCount(res.data.data.length);
    });
    ApiServices.AllPlaylist(data).then((res) => {
      setPlaylistCount(res.data.data.length);
    });
     ApiServices.AllFlashcard(data).then((res) => {
      setFlashcardCount(res.data.data.length);
    });
  }, []);

  const fetchCourses = () => {
    setLoading(true);
    axios
      .post("http://localhost:7000/apis/course/pagination", {
        limit: 1000,
        pageno: 1,
      })
      .then((res) => {
        if (res.data.success) {
          const activeCourses = res.data.data.filter(
            (course) => course.status === true
          );
          setCourses(activeCourses);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err?.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div
      style={{
        background: "linear-gradient(to bottom, #fffdfb, #f7f9fc)",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          padding: "80px 20px",
          background: "linear-gradient(to right, #FDC800, #FFEFBA)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          flexWrap: "wrap",
          borderBottomLeftRadius: "50px",
          borderBottomRightRadius: "50px",
        }}
      >
        <div style={{ maxWidth: "550px", marginBottom: "30px" }}>
          <h1
            style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "#333",
              lineHeight: "1.2",
            }}
          >
            Welcome to <span style={{ color: "#fff" }}>InsightShare</span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#333", marginTop: "20px" }}>
            Empowering learners with curated study materials, playlists,
            flashcards, and more.
          </p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/906/906175.png"
          alt="Hero"
          style={{
            width: "280px",
            borderRadius: "20px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
          }}
        />
      </div>
           <section className="py-5 mt-5" style={{ backgroundColor: "#fff", borderRadius: "16px" }}>
          <div className="container">
            <h2 className="text-center text-success fw-bold mb-4">📊 Your Learning Summary</h2>
            <div className="row g-4 justify-content-center">
              <div className="col-md-5">
                <div className="bg-primary text-light p-4 rounded-4 shadow text-center">
                  <h4>Total Materials</h4>
                  <h2 className="fw-bold">{materialCount}</h2>
                  <Link to="/material" className="btn btn-outline-light mt-2">
                    ➕ Add Material
                  </Link>
                </div>
              </div>
              <div className="col-md-5">
                <div className="bg-success text-light p-4 rounded-4 shadow text-center">
                  <h4>Total Playlists</h4>
                  <h2 className="fw-bold">{playlistCount}</h2>
                  <Link to="/playlist" className="btn btn-outline-light mt-2">
                    ➕ Add Playlist
                  </Link>
                </div>
              </div>
                 <div className="col-md-5">
                <div className="bg-success text-light p-4 rounded-4 shadow text-center">
                  <h4>Total Flashcards</h4>
                  <h2 className="fw-bold">{flashcardCount}</h2>
                  <Link to="/flashcard" className="btn btn-outline-light mt-2">
                    ➕ Add Flashcard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      {/* Info Boxes */}
      <div className="container" style={{ marginTop: "-30px", marginBottom: "40px" }}>
        <div className="row text-center g-3">
          {[
            { title: "Courses", icon: "🎓" },
            { title: "Subjects", icon: "📘" },
            { title: "Materials", icon: "📂" },
            { title: "Flashcards", icon: "🧠" },
            { title: "Playlists", icon: "🎥" },
            { title: "Requests", icon: "📩" },
          ].map((item, i) => (
            <div className="col-6 col-md-2" key={i}>
              <div
                className="p-3 rounded shadow-sm bg-white"
                style={{ borderRadius: "12px", fontSize: "0.9rem" }}
              >
                <div style={{ fontSize: "1.8rem" }}>{item.icon}</div>
                <div className="fw-semibold mt-1">{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Courses Section */}
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: "#333" }}>
            Available Courses
          </h2>
          <p className="text-muted">Explore the courses we currently offer</p>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center">
            <DotLoader color="#FDC800" size={60} />
          </div>
        ) : (
          <div className="row g-4">
            {courses.length > 0 ? (
              courses.map((course) => (
                <div className="col-md-4 col-sm-6" key={course._id}>
                  <div
                    className="card h-100 border-0 shadow-sm"
                    style={{
                      borderRadius: "16px",
                      transition: "transform 0.3s",
                    }}
                  >
                    {course.course_logo ? (
                      <img
                        src={course.course_logo}
                        alt={course.course_name}
                        className="card-img-top"
                        style={{
                          height: "200px",
                          objectFit: "contain",
                          padding: "15px",
                          background: "#f0f2f5",
                          borderTopLeftRadius: "16px",
                          borderTopRightRadius: "16px",
                        }}
                      />
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center bg-light"
                        style={{
                          height: "200px",
                          borderTopLeftRadius: "16px",
                          borderTopRightRadius: "16px",
                          color: "#aaa",
                          fontSize: "1.2rem",
                        }}
                      >
                        No Logo
                      </div>
                    )}
                    <div className="card-body text-center">
                      <h5 className="fw-semibold">{course.course_name}</h5>
                      <Link
                        to={`/viewsubject/${course._id}`}
                        className="btn btn-sm btn-warning mt-2"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted">No active courses found.</div>
            )}
          </div>
        )}
      </div>

      {/* Footer space */}
      <div style={{ height: "80px" }}></div>
    </div>
  );
}
