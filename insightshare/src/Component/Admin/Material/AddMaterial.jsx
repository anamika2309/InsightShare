import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import ApiServices from "../../services/ApiServices";

export default function AddMaterial() {
  const [load, setLoad] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [attachment, setAttachment] = useState([]);
  const [subject_id, setSubject_id] = useState("");
  const [allSubject, setAllSubject] = useState([]);

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);

    let formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("materialType", materialType);
    formData.append("subject_id", subject_id);
    formData.append("addById", sessionStorage.getItem("userId"));

    for (let file of attachment) {
      formData.append("attachment", file);
    }

    ApiServices.AddMaterial(formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setTitle("");
          setDescription("");
          setMaterialType("");
          setAttachment([]);
          setSubject_id("");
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

  useEffect(() => {
    ApiServices.AllSubject({ status: true })
      .then((res) => {
        if (res.data.success) {
          setAllSubject(res.data.data);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      });
  }, []);

  return (
    <>
      {load ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} loading={load} />
      ) : (
        <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
          <div className="container">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-dark">Add New Material</h2>
              <p className="text-muted">Fill in the details below to upload new material</p>
            </div>

            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <form className="bg-white border rounded shadow p-4" onSubmit={handleForm}>
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label fw-semibold">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      placeholder="Enter material title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label fw-semibold">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      id="description"
                      placeholder="Enter material description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="materialType" className="form-label fw-semibold">Material Type</label>
                    <input
                      type="text"
                      className="form-control"
                      id="materialType"
                      placeholder="e.g., PDF, Video"
                      value={materialType}
                      onChange={(e) => setMaterialType(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="attachment" className="form-label fw-semibold">Attachments</label>
                    <input
                      type="file"
                      className="form-control"
                      id="attachment"
                      multiple
                      onChange={(e) => setAttachment([...e.target.files])}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="subject_id" className="form-label fw-semibold">Select Course</label>
                    <select
                      className="form-select"
                      id="subject_id"
                      value={subject_id}
                      onChange={(e) => setSubject_id(e.target.value)}
                      required
                    >
                      <option value="">Choose Course</option>
                      {allSubject.map((subj, index) => (
                        <option key={index} value={subj._id}>
                          {subj.subject_name}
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
      )}
    </>
  );
}
