import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ViewMaterial() {
  const { courseId, subjectId } = useParams();
  const [materials, setMaterials] = useState([]);
  const [filteredMaterials, setFilteredMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchMaterials = () => {
    setLoading(true);
    axios
      .post("http://localhost:7000/apis/material/pagination", {
        limit: 1000,
        pageno: 1,
      })
      .then((res) => {
        if (res.data.success) {
          const filtered = res.data.data.filter(
            (mat) =>
              mat.status === true &&
              mat.subject_id?._id === subjectId &&
              mat.subject_id?.courseId?._id === courseId
          );
          setMaterials(filtered);
          setFilteredMaterials(filtered);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMaterials();
  }, [courseId, subjectId]);

  // Handle search filtering
  useEffect(() => {
    const filtered = materials.filter(
      (mat) =>
        mat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mat.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMaterials(filtered);
  }, [searchTerm, materials]);

  return (
    <div
      style={{
        padding: "60px 0",
        minHeight: "100vh",
        background: "linear-gradient(to right, #f8f9fa, #e8ebee)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="fw-bold text-primary">📄 Materials for This Subject</h1>
          <p className="text-muted">Browse and search study materials for better learning.</p>
        </div>

        {/* Search Bar */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control form-control-lg shadow-sm"
              placeholder="🔍 Search by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center">
            <DotLoader color="#FDC800" />
          </div>
        ) : filteredMaterials.length > 0 ? (
          <div className="row g-4">
            {filteredMaterials.map((mat) => {
              const fileUrl = mat.attachment?.[0];
              const isPDF = fileUrl?.toLowerCase().endsWith(".pdf");

              return (
                <div className="col-md-4 col-sm-6" key={mat._id}>
                  <div className="card shadow-sm h-100 border-0" style={{ borderRadius: "16px" }}>
                    <div
                      style={{
                        height: "200px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#f0f0f0",
                        borderTopLeftRadius: "16px",
                        borderTopRightRadius: "16px",
                      }}
                    >
                      {isPDF ? (
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg"
                          alt="PDF"
                          style={{ height: "60px" }}
                        />
                      ) : fileUrl ? (
                        <img
                          src={fileUrl}
                          alt="Material"
                          style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                            objectFit: "cover",
                            borderTopLeftRadius: "16px",
                            borderTopRightRadius: "16px",
                          }}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/180x120?text=No+Image";
                          }}
                        />
                      ) : (
                        <img
                          src="https://placehold.co/180x120?text=No+Image"
                          alt="Placeholder"
                          style={{ height: "80px" }}
                        />
                      )}
                    </div>
                    <div className="card-body text-center">
                      <h5 className="fw-bold">{mat.title}</h5>
                      <p className="text-muted small">{mat.description}</p>
                      <span className="badge bg-info text-dark mb-2">{mat.materialType}</span>
                      {fileUrl && (
                        <div className="d-flex justify-content-center mt-2">
                          <a href={fileUrl} download className="btn btn-sm btn-success">
                            ⬇ Download
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-muted fs-5 mt-5">
            No materials found for this subject.
          </div>
        )}

        {/* Back Button */}
        <div className="text-center mt-5">
          <Link to={`/viewsubject/${courseId}`} className="btn btn-outline-secondary">
            ⬅ Back to Subjects
          </Link>
        </div>
      </div>
    </div>
  );
}
