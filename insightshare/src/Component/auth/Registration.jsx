import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";
import axios from "axios";

export default function Registration() {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [profileimage, setProfileimage] = useState("");
  const [load, setLoad] = useState(false);
  const nav = useNavigate();

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);
    const token = sessionStorage.getItem("token");

    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("contact", contact);
    formData.append("profileimage", profileimage);

    axios
      .post("http://localhost:7000/apis/student/add", formData, {
        headers: { Authorization: token },
      })
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          setName("");
          setEmail("");
          setPassword("");
          setContact("");
          setProfileimage("");

          // Auto login after registration
          axios
            .post("http://localhost:7000/apis/user/login", { email, password })
            .then((res) => {
              if (res.data.success) {
                toast.success(res.data.message);
                sessionStorage.setItem("isLogin", true);
                sessionStorage.setItem("username", res.data.data.username);
                sessionStorage.setItem("email", res.data.data.email);
                sessionStorage.setItem("userType", res.data.data.userType);
                sessionStorage.setItem("token", res.data.token);
                nav(res.data.data.userType == 1 ? "/admin" : "/");
              } else {
                toast.error(res.data.message);
              }
            })
            .catch((err) => {
              toast.error(err.message);
            });
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setTimeout(() => setLoad(false), 1000);
      });
  };

  return (
    <div
      style={{
        backgroundImage: `url("/assets/img/gallery/login.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {load ? (
        <DotLoader color="#FDC800" size={50} />
      ) : (
        <div
          className="shadow-lg p-4 rounded bg-white"
          style={{
            width: "100%",
            maxWidth: "500px",
            opacity: 0.95,
          }}
        >
          <h2 className="text-center mb-4 text-primary">Sign Up</h2>
          <form onSubmit={handleForm}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Your Name
              </label>
              <input
                type="text"
                className="form-control"
                id="username"
                value={username}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Your Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Your Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contact" className="form-label">
                Your Contact
              </label>
              <input
                type="tel"
                className="form-control"
                id="contact"
                maxLength={10}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="profileimage" className="form-label">
                Profile Image
              </label>
              <input
                type="file"
                className="form-control"
                id="profileimage"
                onChange={(e) => setProfileimage(e.target.files[0])}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Sign Up
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
