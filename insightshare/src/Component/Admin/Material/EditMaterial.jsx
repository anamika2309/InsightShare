import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditMaterial() {
  const { id } = useParams();
  const nav = useNavigate();

  const [load, setLoad] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [attachment, setAttachment] = useState([]);
  const [previousFiles, setPreviousFiles] = useState([]);
  const [subject_id, setSubject_id] = useState("");
  const [allSubject, setAllSubject] = useState([]);

  useEffect(() => {
    if (id) {
      fetchSingleMaterial();
      fetchSubjects();
    }
  }, [id]);

  const fetchSingleMaterial = async () => {
    try {
      const res = await ApiServices.singleMaterial({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setTitle(data.title);
        setDescription(data.description);
        setMaterialType(data.materialType);
        setSubject_id(data.subject_id?._id);
        setPreviousFiles(data.attachment || []);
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
        setAllSubject(res.data.data);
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

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("materialType", materialType);
    formData.append("subject_id", subject_id);
    formData.append("addById", sessionStorage.getItem("userId"));
    formData.append("_id", id);

    for (let file of attachment) {
      formData.append("attachment", file);
    }

    try {
      const res = await ApiServices.updateMaterial(formData);
      if (res.data.success) {
        toast.success(res.data.message);
        nav("/managematerial");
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
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} />
      ) : (
        <div
          className="min-vh-100 d-flex align-items-center"
          style={{
            background: "linear-gradient(to right, #f8f9fa, #dbeafe)",
            padding: "60px 0",
          }}
        >
          <div className="container">
            <div
              className="mx-auto p-4 rounded shadow"
              style={{
                maxWidth: "600px",
                background: "#fff",
                backdropFilter: "blur(5px)",
              }}
            >
              <div className="text-center mb-4">
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Material</h3>
              </div>

              {previousFiles.length > 0 && (
                <div className="mb-3">
                  <label className="form-label fw-semibold">Previous Attachments</label>
                  <ul className="list-unstyled">
                    {previousFiles.map((file, index) => (
                      <li key={index}>
                        <a href={file} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                          📎 File {index + 1}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Material Type</label>
                  <input
                    type="text"
                    className="form-control"
                    value={materialType}
                    onChange={(e) => setMaterialType(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Attachments</label>
                  <input
                    type="file"
                    className="form-control"
                    multiple
                    onChange={(e) => setAttachment([...e.target.files])}
                    accept="*/*"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Subject</label>
                  <select
                    className="form-select"
                    value={subject_id}
                    onChange={(e) => setSubject_id(e.target.value)}
                    required
                  >
                    <option value="">-- Select Subject --</option>
                    {allSubject.map((el) => (
                      <option key={el._id} value={el._id}>
                        {el.subject_name}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
                  {load ? "Updating..." : "Update Material"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
