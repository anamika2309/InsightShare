import React, { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import ApiServices from "../../services/ApiServices";

export default function AddPlaylist() {
  const [load, setLoad] = useState(false);
  const [playlistTitle, setPlaylistTitle] = useState("");
  const [videoLinks, setVideoLinks] = useState([""]);
  const [isPublic, setIsPublic] = useState(false);
  const [subject_id, setSubject_id] = useState("");
  const [allSubjects, setAllSubjects] = useState([]);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = () => {
    const data = { status: true };
    ApiServices.AllSubject(data)
      .then((res) => {
        if (res.data.success) {
          setAllSubjects(res.data.data);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  const handleVideoLinkChange = (index, value) => {
    const newLinks = [...videoLinks];
    newLinks[index] = value;
    setVideoLinks(newLinks);
  };

  const addVideoLinkField = () => {
    setVideoLinks([...videoLinks, ""]);
  };

  const removeVideoLinkField = (index) => {
    const newLinks = [...videoLinks];
    newLinks.splice(index, 1);
    setVideoLinks(newLinks);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);

    const formData = new FormData();
    formData.append("playlistTitle", playlistTitle);
    videoLinks.forEach((link) => {
      if (link.trim()) {
        formData.append("videoLinks[]", link);
      }
    });
    formData.append("subject_id", subject_id);
    formData.append("addedById", sessionStorage.getItem("userId"));
    formData.append("isPublic", isPublic ? "true" : "false");

    ApiServices.AddPlaylist(formData)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setPlaylistTitle("");
          setVideoLinks([""]);
          setSubject_id("");
          setIsPublic(false);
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
        <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
          <div className="container">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-dark">Add New Playlist</h2>
              <p className="text-muted">Provide details to add a new video playlist</p>
            </div>

            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <form className="bg-white border rounded shadow p-4" onSubmit={handleForm}>
                  <div className="mb-3">
                    <label htmlFor="playlistTitle" className="form-label fw-semibold">
                      Playlist Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="playlistTitle"
                      placeholder="Enter playlist title"
                      value={playlistTitle}
                      onChange={(e) => setPlaylistTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Video Links</label>
                    {videoLinks.map((link, index) => (
                      <div key={index} className="d-flex mb-2">
                        <input
                          type="url"
                          className="form-control me-2"
                          placeholder={`Video link #${index + 1}`}
                          value={link}
                          onChange={(e) => handleVideoLinkChange(index, e.target.value)}
                          required
                        />
                        {videoLinks.length > 1 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => removeVideoLinkField(index)}
                          >
                            &times;
                          </button>
                        )}
                      </div>
                    ))}
                    <button type="button" className="btn btn-sm btn-outline-primary" onClick={addVideoLinkField}>
                      + Add another link
                    </button>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="subjectSelect" className="form-label fw-semibold">
                      Subject
                    </label>
                    <select
                      className="form-select"
                      id="subjectSelect"
                      value={subject_id}
                      onChange={(e) => setSubject_id(e.target.value)}
                      required
                    >
                      <option value="">Choose Subject</option>
                      {allSubjects.map((el, i) => (
                        <option key={i} value={el._id}>
                          {el.subject_name}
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
                        style={{ width: "50px", height: "25px", cursor: "pointer" }}
                      />
                      <label className="form-check-label ms-2" htmlFor="isPublicSwitch">
                        {isPublic ? "Public" : "Private"}
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-warning w-100 text-white fw-bold">
                    Add Playlist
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
