import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditPlaylist() {
  const { id } = useParams();
  const nav = useNavigate();

  const [load, setLoad] = useState(false);
  const [playlistTitle, setPlaylistTitle] = useState("");
  const [videoLinks, setVideoLinks] = useState([""]);
  const [subject_id, setSubject_id] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [allSubjects, setAllSubjects] = useState([]);

  useEffect(() => {
    if (id) {
      fetchSinglePlaylist();
      fetchSubjects();
    }
  }, [id]);

  const fetchSinglePlaylist = async () => {
    try {
      const res = await ApiServices.singlePlaylist({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setPlaylistTitle(data.playlistTitle);
        setVideoLinks(Array.isArray(data.videoLinks) ? data.videoLinks : [""]);
        setSubject_id(data.subject_id?._id || "");
        setIsPublic(data.isPublic || false);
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

  const handleVideoLinkChange = (index, value) => {
    const updatedLinks = [...videoLinks];
    updatedLinks[index] = value;
    setVideoLinks(updatedLinks);
  };

  const addVideoLinkField = () => {
    setVideoLinks([...videoLinks, ""]);
  };

  const removeVideoLinkField = (index) => {
    const updatedLinks = videoLinks.filter((_, i) => i !== index);
    setVideoLinks(updatedLinks.length ? updatedLinks : [""]);
  };

  const handleForm = async (e) => {
    e.preventDefault();
    setLoad(true);

    const data = {
      _id: id,
      playlistTitle,
      videoLinks: videoLinks.filter((link) => link.trim() !== ""),
      subject_id,
      isPublic,
      addedById: sessionStorage.getItem("userId"),
    };

    try {
      const res = await ApiServices.updatePlaylist(data);
      if (res.data.success) {
        toast.success(res.data.message);
        nav("/manageplaylist");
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
                maxWidth: "700px",
                background: "#fff",
                backdropFilter: "blur(5px)",
              }}
            >
              <div className="text-center mb-4">
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Playlist</h3>
              </div>

              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label">Playlist Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={playlistTitle}
                    onChange={(e) => setPlaylistTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Video Links</label>
                  {videoLinks.map((link, index) => (
                    <div key={index} className="d-flex align-items-center mb-2">
                      <input
                        type="url"
                        className="form-control me-2"
                        value={link}
                        placeholder={`Video Link ${index + 1}`}
                        onChange={(e) => handleVideoLinkChange(index, e.target.value)}
                        required
                      />
                      {videoLinks.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => removeVideoLinkField(index)}
                        >
                          <i className="fa fa-trash"></i>
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" className="btn btn-outline-primary btn-sm" onClick={addVideoLinkField}>
                    <i className="fa fa-plus me-1"></i>Add Video Link
                  </button>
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

                <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
                  Update Playlist
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
