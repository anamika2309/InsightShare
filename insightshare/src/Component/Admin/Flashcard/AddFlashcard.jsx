import React, { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import ApiServices from "../../services/ApiServices";

export default function AddFlashcard() {
  const [load, setLoad] = useState(false);
  const [title, setTitle] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [subject_id, setSubject_id] = useState("");
  const [allSubjects, setAllSubjects] = useState([]);

  useEffect(() => {
    ApiServices.AllSubject({ status: true })
      .then((res) => {
        if (res.data.success) {
          setAllSubjects(res.data.data);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err.message));
  }, []);

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject_id", subject_id);
    formData.append("addedById", sessionStorage.getItem("username"));
    formData.append("isPublic", isPublic ? "true" : "false");

    ApiServices.AddFlashcard(formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setTitle("");
          setIsPublic(false);
          setSubject_id("");
        } else {
          toast.error(res.data.message || "Failed to add flashcard.");
        }
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoad(false));
  };

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} loading={load} />
      ) : (
        <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
          <div className="container">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-dark">Add New Flashcard</h2>
              <p className="text-muted">Fill in the details below to create a new flashcard set</p>
            </div>

            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <form className="bg-white border rounded shadow p-4" onSubmit={handleForm}>
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label fw-semibold">Flashcard Title</label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      placeholder="Enter flashcard title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="subject_id" className="form-label fw-semibold">Select Subject</label>
                    <select
                      className="form-select"
                      id="subject_id"
                      value={subject_id}
                      onChange={(e) => setSubject_id(e.target.value)}
                      required
                    >
                      <option value="">Choose Subject</option>
                      {allSubjects.map((subject, index) => (
                        <option key={index} value={subject._id}>
                          {subject.subject_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="isPublicSwitch" className="form-label fw-semibold">Visibility</label>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="isPublicSwitch"
                        checked={isPublic}
                        onChange={(e) => setIsPublic(e.target.checked)}
                        style={{ width: '50px', height: '25px', cursor: 'pointer' }}
                      />
                      <label className="form-check-label ms-2" htmlFor="isPublicSwitch">
                        {isPublic ? "Public" : "Private"}
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-warning w-100 text-white fw-bold">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
