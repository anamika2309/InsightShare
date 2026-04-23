import { useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";

export default function AddCourse() {
  const [load, setLoad] = useState(false);
  const [course_name, setName] = useState("");
  const [course_logo, setLogo] = useState({});

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);

    const formData = new FormData();
    formData.append("course_name", course_name);
    formData.append("course_logo", course_logo);

    axios
      .post("http://localhost:7000/apis/course/add", formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setName("");
          setLogo({});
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

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} loading={load} />
      ) : (
        <>
          {/* Add Course Section */}
          <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
            <div className="container">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-dark">Add a New Course</h2>
                <p className="text-muted">Fill in the details below to add a new course</p>
              </div>

              <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                  <form className="bg-white border rounded shadow p-4" onSubmit={handleForm}>
                    <div className="mb-3">
                      <label htmlFor="courseName" className="form-label fw-semibold">
                        Course Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="courseName"
                        placeholder="Enter course name"
                        value={course_name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="courseLogo" className="form-label fw-semibold">
                        Course Logo
                      </label>
                      <input
                        type="file"
                        className="form-control"
                        id="courseLogo"
                        onChange={(e) => setLogo(e.target.files[0])}
                        required
                      />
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
