import React, { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditFlashcard() {
  const { id } = useParams();
  const nav = useNavigate();

  const [load, setLoad] = useState(false);
  const [title, setTitle] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [subject_id, setSubject_id] = useState("");
  const [allSubjects, setAllSubjects] = useState([]);

  useEffect(() => {
    if (id) {
      fetchFlashcard();
      fetchSubjects();
    }
  }, [id]);

  const fetchFlashcard = async () => {
    try {
      const res = await ApiServices.singleFlashcard({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setTitle(data.title);
        setIsPublic(data.isPublic);
        setSubject_id(data.subject_id?._id);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await ApiServices.AllSubject({ status: true });
      if (res.data.success) {
        setAllSubjects(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleForm = async (e) => {
    e.preventDefault();
    setLoad(true);

    const data = {
      _id: id,
      title,
      subject_id,
      addedById: sessionStorage.getItem("username"),
      isPublic
    };

    try {
      const res = await ApiServices.updateFlashcard(data);
      if (res.data.success) {
        toast.success(res.data.message);
        nav("/admin/manageflashcard");
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoad(false);
    }
  };

  return (
    <>
      {load ? (
        <DotLoader
          color="#FDC800"
          cssOverride={{ display: "block", margin: "0 auto" }}
          size={50}
        />
      ) : (
        <div
          className="min-vh-100 d-flex align-items-center"
          style={{
            background: "linear-gradient(to right, #f8f9fa, #e0f2fe)",
            padding: "60px 0",
          }}
        >
          <div className="container">
            <div
              className="mx-auto p-4 rounded shadow"
              style={{ maxWidth: "600px", background: "#ffffff" }}
            >
              <div className="text-center mb-4">
                <h3 className="fw-bold border-bottom pb-2 text-primary">
                  Edit Flashcard
                </h3>
              </div>

              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label">Flashcard Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <select
                    className="form-select"
                    value={subject_id}
                    onChange={(e) => setSubject_id(e.target.value)}
                    required
                  >
                    <option value="">-- Select Subject --</option>
                    {allSubjects.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.subject_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="isPublicSwitch" className="form-label fw-semibold">
                    Visibility
                  </label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="isPublicSwitch"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                      style={{ width: "50px", height: "25px", cursor: "pointer" }}
                    />
                    <label className="form-check-label ms-2" htmlFor="isPublicSwitch">
                      {isPublic ? "Public" : "Private"}
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold py-2"
                >
                  Update Flashcard
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
