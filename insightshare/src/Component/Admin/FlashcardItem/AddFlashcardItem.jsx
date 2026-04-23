import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { DotLoader } from "react-spinners";

export default function AddFlashcardItem() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [flashCardId, setFlashCardId] = useState("");
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFlashcards = async () => {
      try {
        const res = await axios.post("http://localhost:7000/apis/flashcard/all");
        setFlashcards(res.data.flashcards || []);
      } catch (err) {
        toast.error("Failed to load flashcards");
      }
    };

    fetchFlashcards();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim() || !answer.trim() || !flashCardId) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:7000/apis/flashitem/add", {
        question,
        answer,
        flashCardId,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Flashcard item added!");
        setQuestion("");
        setAnswer("");
        setFlashCardId("");
      } else {
        toast.error(res.data.message || "Failed to add flashcard item.");
      }
    } catch (err) {
      toast.error("Something went wrong: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading ? (
        <DotLoader color="#FDC800" cssOverride={{ display: "block", margin: "0 auto" }} size={50} />
      ) : (
        <section className="py-5" style={{ backgroundColor: "#fffbe6" }}>
          <div className="container">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-dark">Add Flashcard Item</h2>
              <p className="text-muted">Provide a question and answer for an existing flashcard</p>
            </div>

            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <form className="bg-white border rounded shadow p-4" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="question" className="form-label fw-semibold">Question</label>
                    <textarea
                      className="form-control"
                      id="question"
                      rows={3}
                      placeholder="Enter the question"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="answer" className="form-label fw-semibold">Answer</label>
                    <textarea
                      className="form-control"
                      id="answer"
                      rows={3}
                      placeholder="Enter the answer"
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
                      {flashcards.map((fc) => (
                        <option key={fc._id} value={fc._id}>
                          {fc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="btn btn-warning w-100 text-white fw-bold" disabled={loading}>
                    Add Flashcard Item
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
