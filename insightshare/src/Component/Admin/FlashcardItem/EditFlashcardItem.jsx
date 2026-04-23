import { useEffect, useState } from "react";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import ApiServices from "../../services/ApiServices";

export default function EditFlashcardItem() {
  const { id } = useParams();
  const nav = useNavigate();

  const [load, setLoad] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [flashCardId, setFlashCardId] = useState("");
  const [flashcards, setFlashcards] = useState([]);

  useEffect(() => {
    if (id) {
      fetchSingleFlashcardItem();
      fetchAllFlashcards();
    }
  }, [id]);

  const fetchSingleFlashcardItem = async () => {
    try {
      const res = await ApiServices.singleFlashcardItem({ _id: id });
      if (res.data.success) {
        const data = res.data.data;
        setQuestion(data.question);
        setAnswer(data.answer);
        setFlashCardId(data.flashCardId?._id || "");
        toast.success("Flashcard item loaded successfully");
      } else {
        toast.error(res.data.message || "Failed to load flashcard item");
      }
    } catch (err) {
      toast.error("Failed to load flashcard item");
    }
  };

  const fetchAllFlashcards = async () => {
    try {
      const res = await ApiServices.allFlashcards();

      const flashcardList = res.data.data || res.data.flashcards || [];
      setFlashcards(Array.isArray(flashcardList) ? flashcardList : []);

      if (flashcardList.length > 0) {
        toast.success("Flashcards loaded successfully");
      } else {
        toast.warning("No flashcards found");
      }
    } catch (err) {
      toast.error("Failed to load flashcards");
    }
  };

  const handleForm = async (e) => {
    e.preventDefault();
    setLoad(true);

    if (!question.trim() || !answer.trim() || !flashCardId) {
      toast.error("Please fill in all fields.");
      setLoad(false);
      return;
    }

    const payload = {
      _id: id,
      question,
      answer,
      flashCardId,
    };

    try {
      const res = await ApiServices.updateFlashcardItem(payload);
      if (res.data.success) {
        toast.success(res.data.message);
        nav("/manageflashcarditem");
      } else {
        toast.error(res.data.message || "Update failed");
      }
    } catch (err) {
      toast.error("Something went wrong: " + (err.response?.data?.message || err.message));
    } finally {
      setLoad(false);
    }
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
                <h3 className="fw-bold border-bottom pb-2 text-primary">Edit Flashcard Item</h3>
              </div>

              <form onSubmit={handleForm}>
                <div className="mb-3">
                  <label className="form-label">Question</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Answer</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="flashcard" className="form-label fw-semibold">Select Flashcard</label>
                  <select
                    className="form-select"
                    id="flashcard"
                    value={flashCardId}
                    onChange={(e) => setFlashCardId(e.target.value)}
                    required
                  >
                    <option value="">Choose Flashcard</option>
                    {flashcards.length === 0 ? (
                      <option disabled>No flashcards found</option>
                    ) : (
                      flashcards.map((fc) => (
                        <option key={fc._id} value={fc._id}>
                          {fc.title || "Untitled"}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold py-2"
                  disabled={load}
                >
                  {load ? "Updating..." : "Update Flashcard Item"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
