import { useEffect, useState } from "react";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { Modal, Button } from "react-bootstrap";

export default function ViewPlaylist() {
  const [playlist, setPlaylist] = useState([]);
  const [filteredPlaylist, setFilteredPlaylist] = useState([]);
  const [load, setLoad] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activePlaylist, setActivePlaylist] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoad(true);
    axios
      .post("http://localhost:7000/apis/playlist/pagination", {
        pageno: 1,
        limit: 1000,
        isPublic: true,
      })
      .then((res) => {
        if (res.data.success) {
          setPlaylist(res.data.data);
          setFilteredPlaylist(res.data.data);
        }
      })
      .catch((err) => console.error("Error:", err.message))
      .finally(() => setLoad(false));
  }, []);

  const getEmbedUrl = (url) => {
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtube.com")) {
        return `https://www.youtube.com/embed/${parsed.searchParams.get("v")}`;
      } else if (parsed.hostname.includes("youtu.be")) {
        return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
      }
      return null;
    } catch {
      return null;
    }
  };

  const getThumbnail = (url) => {
    try {
      const parsed = new URL(url);
      const videoId =
        parsed.hostname.includes("youtube.com")
          ? parsed.searchParams.get("v")
          : parsed.pathname.slice(1);
      return `https://img.youtube.com/vi/${videoId}/0.jpg`;
    } catch {
      return "https://placehold.co/300x200?text=No+Thumbnail";
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = playlist.filter((p) =>
      p.playlistTitle.toLowerCase().includes(value)
    );
    setFilteredPlaylist(filtered);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafe" }}>
      {/* Top Banner */}
      <div
        style={{
          background: "linear-gradient(to right, #ffe259, #ffa751)",
          color: "#fff",
          padding: "50px 0",
          borderBottomLeftRadius: "40px",
          borderBottomRightRadius: "40px",
        }}
      >
        <div className="container text-center">
          <h1 className="fw-bold">🎥 InsightShare Playlists</h1>
          <p className="lead">Learn better with curated YouTube content by subject.</p>
          <div className="d-flex justify-content-center mt-4">
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search playlists..."
              className="form-control"
              style={{ maxWidth: "400px", borderRadius: "30px", padding: "10px 20px" }}
            />
          </div>
        </div>
      </div>

      {/* Playlist Grid */}
      <div className="container py-5">
        {load ? (
          <div className="text-center">
            <DotLoader color="#FDC800" />
          </div>
        ) : (
          <div className="row g-4">
            {filteredPlaylist.length > 0 ? (
              filteredPlaylist.map((item) => {
                const thumbnail = getThumbnail(item.videoLinks?.[0]);
                return (
                  <div className="col-md-6 col-lg-4" key={item._id}>
                    <div
                      className="card shadow-sm h-100 border-0"
                      style={{ borderRadius: "16px", overflow: "hidden" }}
                    >
                      <img
                        src={thumbnail}
                        alt="Video Thumbnail"
                        className="card-img-top"
                        style={{
                          height: "200px",
                          objectFit: "cover",
                          backgroundColor: "#eaeaea",
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://placehold.co/300x200?text=No+Image";
                        }}
                      />
                      <div className="card-body text-center d-flex flex-column">
                        <h5 className="fw-bold">{item.playlistTitle}</h5>
                        <p className="mb-1 text-muted">
                          <strong>Subject:</strong> {item.subject_id?.subject_name || "N/A"}
                        </p>
                        <p className="mb-2">
                          <strong>Visibility:</strong>{" "}
                          <span className={`badge ${item.isPublic ? "bg-success" : "bg-secondary"}`}>
                            {item.isPublic ? "Public" : "Private"}
                          </span>
                        </p>
                        <button
                          className="btn btn-outline-primary mt-auto"
                          onClick={() => {
                            setActivePlaylist(item);
                            setShowModal(true);
                          }}
                        >
                          ▶ Watch Videos
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-muted">No playlists found.</div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{activePlaylist?.playlistTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {Array.isArray(activePlaylist?.videoLinks) &&
          activePlaylist.videoLinks.length > 0 ? (
            activePlaylist.videoLinks.map((link, index) => {
              const embedUrl = getEmbedUrl(link);
              return embedUrl ? (
                <div key={index} className="mb-4" style={{ width: "100%", aspectRatio: "16 / 9" }}>
                  <iframe
                    src={embedUrl}
                    title={`Video ${index + 1}`}
                    allowFullScreen
                    frameBorder="0"
                    style={{ width: "100%", height: "100%", border: "none" }}
                  />
                </div>
              ) : (
                <p key={index} className="text-danger">
                  Invalid video link
                </p>
              );
            })
          ) : (
            <p className="text-muted">No videos available for this playlist.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
