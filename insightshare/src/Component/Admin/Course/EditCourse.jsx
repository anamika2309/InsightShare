import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditCourse() {
  const { id } = useParams();
  const [load, setLoad] = useState(false);
  const [course_name, setName] = useState("");
  const [course_logo, setImage] = useState({});
  const [imageName, setImageName] = useState("");
  const [previousImg, setPreviousImg] = useState("");

  const nav = useNavigate();

  useEffect(() => {
    if (id) fetchSingleCourse();
  }, [id]);

  const fetchSingleCourse = async () => {
    try {
      const res = await ApiServices.singleCourse({ _id: id });
      if (res.data.success) {
        setName(res.data.data.course_name);
        setPreviousImg(res.data.data.course_logo);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const changeImage = (e) => {
    setImage(e.target.files[0]);
    setImageName(e.target.value);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);
    const formData = new FormData();
    formData.append("course_name", course_name);
    formData.append("course_logo", course_logo);
    formData.append("_id", id);

    ApiServices.updateCourse(formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          nav("/admin/managecourse");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      })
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
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Course</h3>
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
                  <label className="form-label">Course Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={course_name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Course Logo</label>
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
                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold py-2"
                  disabled={load}
                >
                  {load ? "Submitting..." : "Update Course"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
