import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";
import ApiServices from "../../services/ApiServices";

export default function AddSubject() {
  const [load, setLoad] = useState(false);
  const [subject_name, setName] = useState("");
  const [subject_logo, setLogo] = useState({});
  const [courseId, setCourseId] = useState("");
  const [allCourse, setAllCourse] = useState([]);

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);
    const formData = new FormData();
    formData.append("subject_name", subject_name);
    formData.append("subject_logo", subject_logo);
    formData.append("courseId", courseId);

    axios
      .post("http://localhost:7000/apis/subject/add", formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setName("");
          setLogo({});
          setCourseId("");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setLoad(false);
      });
  };

  const fetchCourse = () => {
    let data = { status: true };
    ApiServices.allCourse(data)
      .then((res) => {
        if (res.data.success) {
          setAllCourse(res.data.data);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} loading={load} />
      ) : (
        <>
          {/* Add Subject Section */}
          <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
            <div className="container">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-dark">Add a New Subject</h2>
                <p className="text-muted">Fill in the details below to add a new subject</p>
              </div>

              <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                  <form className="bg-white border rounded shadow p-4" onSubmit={handleForm}>
                    <div className="mb-3">
                      <label htmlFor="subjectName" className="form-label fw-semibold">
                        Subject Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="subjectName"
                        placeholder="Enter subject name"
                        value={subject_name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="subjectLogo" className="form-label fw-semibold">
                        Subject Logo
                      </label>
                      <input
                        type="file"
                        className="form-control"
                        id="subjectLogo"
                        onChange={(e) => setLogo(e.target.files[0])}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="courseSelect" className="form-label fw-semibold">
                        Select Course
                      </label>
                      <select
                        className="form-select"
                        id="courseSelect"
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}
                        required
                      >
                        <option value="">-- Choose a course --</option>
                        {allCourse.map((el, index) => (
                          <option key={index} value={el._id}>
                            {el.course_name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button type="submit" className="btn btn-warning w-100 text-white fw-bold">
                      Submit
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
