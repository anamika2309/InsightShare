// src/components/EditSubject.js
import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditSubject() {
  const { id } = useParams();
  const [load, setLoad] = useState(false);
  const [subject_name, setName] = useState("");
  const [subject_logo, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [previousImg, setPreviousImg] = useState("");
  const [courseId, setCourseId] = useState("");
  const [allCourse, setAllCourse] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    fetchCourse();
    if (id) fetchSingleSubject();
  }, [id]);

  const fetchCourse = () => {
    ApiServices.allCourse({ status: true })
      .then((res) => {
        if (res.data.success) {
          setAllCourse(res.data.data);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err.message));
  };

  const fetchSingleSubject = async () => {
    try {
      const res = await ApiServices.singleSubject({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setName(data.subject_name);
        setPreviousImg(data.subject_logo);
        // Check if data.courseId is an object, use _id if so.
        setCourseId(typeof data.courseId === "object" ? data.courseId._id : data.courseId);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const changeImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImageName(e.target.value);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);
    const formData = new FormData();
    formData.append("subject_name", subject_name);
    formData.append("courseId", courseId);
    formData.append("_id", id);

    // Only append subject_logo if a new file is selected
    if (subject_logo && subject_logo.name) {
      formData.append("subject_logo", subject_logo);
    }

    // Debug FormData entries
    for (const [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }

    ApiServices.updateSubject(formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          nav("/admin/managesubject");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoad(false));
  };

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={40} />
      ) : (
        <div
          className="min-vh-100 d-flex align-items-center"
          style={{
            background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
            padding: "60px 0",
          }}
        >
          <div className="container">
            <div
              className="mx-auto p-4 rounded shadow-lg"
              style={{
                maxWidth: "500px",
                background: "rgba(255, 255, 255, 0.85)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="text-center mb-4">
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Subject</h3>
              </div>
              {previousImg && (
                <div className="text-center mb-3">
                  <img
                    src={previousImg}
                    alt="Previous Logo"
                    style={{
                      height: "60px",
                      width: "60px",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                </div>
              )}
              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label">Subject Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={subject_name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Subject Logo</label>
                  <input
                    type="file"
                    className="form-control"
                    onChange={changeImage}
                    accept="image/*"
                  />
                  {imageName && (
                    <small className="text-muted d-block mt-1">
                      Selected: {imageName.split("\\").pop()}
                    </small>
                  )}
                </div>
                <div className="mb-3">
                  <label className="form-label">Select Course</label>
                  <select
                    className="form-select"
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    required
                  >
                    <option value="">-- Choose a course --</option>
                    {allCourse.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.course_name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold py-2"
                  disabled={load}
                >
                  {load ? "Submitting..." : "Update Subject"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
