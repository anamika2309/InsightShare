import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditRequest() {
  const { id } = useParams();
  const nav = useNavigate();

  const [load, setLoad] = useState(false);
  const [materialId, setMaterialId] = useState("");
  const [userId, setUserId] = useState("");
  const [materials, setMaterials] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (id) {
      fetchRequestById();
      fetchMaterials();
      fetchUsers();
    }
  }, [id]);

  const fetchRequestById = async () => {
    try {
      const res = await ApiServices.SingleRequest({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setMaterialId(data.materialId?._id || "");
        setUserId(data.userId?._id || "");
      } else {
        toast.error(res.data.message || "Failed to fetch request");
      }
    } catch (err) {
      toast.error("Error fetching request");
      console.error(err);
    }
  };

  const fetchMaterials = async () => {
    try {
      const res = await ApiServices.AllMaterial({ status: true });
      if (res.data.success) {
        setMaterials(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to load materials");
      }
    } catch (err) {
      toast.error("Error loading materials");
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await ApiServices.AllStudent({ status: true });
      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to load users");
      }
    } catch (err) {
      toast.error("Error loading users");
      console.error(err);
    }
  };

  const handleForm = async (e) => {
    e.preventDefault();
    if (!materialId || !userId) {
      return toast.error("Please select both fields.");
    }

    setLoad(true);

    const data = {
      _id: id,
      materialId,
      userId,
      addedById: sessionStorage.getItem("username"),
    };

    try {
      const res = await ApiServices.UpdateRequest(data);
      if (res.data.success) {
        toast.success(res.data.message || "Request updated successfully");
        nav("/admin/managerequest");
      } else {
        toast.error(res.data.message || "Update failed");
      }
    } catch (err) {
      toast.error(err.message || "Update failed");
      console.error(err);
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
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Material Request</h3>
              </div>

              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Select Material</label>
                  <select
                    className="form-select"
                    value={materialId}
                    onChange={(e) => setMaterialId(e.target.value)}
                    required
                  >
                    <option value="">-- Choose Material --</option>
                    {materials.map((mat) => (
                      <option key={mat._id} value={mat._id}>
                        {mat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Select User</label>
                  <select
                    className="form-select"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    required
                  >
                    <option value="">-- Choose User --</option>
                    {users.map((student) => (
                      <option key={student._id} value={student.user_id?._id}>
                        {student.user_id?.username
                          ? `${student.user_id.username} (${student.user_id.email})`
                          : student.user_id?.email || "Unnamed"}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
                  Update Request
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
