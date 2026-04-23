import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { DotLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setLoad] = useState(false);
  const nav = useNavigate();

  const handleForm = (e) => {
    e.preventDefault();
    setLoad(true);

    axios
      .post("http://localhost:7000/apis/user/login", { email, password })
      .then((res) => {
        setLoad(false);
        if (res.data.success) {
          toast.success(res.data.message);
          sessionStorage.setItem("isLogin", true);
          sessionStorage.setItem("username", res.data.data.username);
          sessionStorage.setItem("email", res.data.data.email);
          sessionStorage.setItem("userType", res.data.data.userType);
          sessionStorage.setItem("token", res.data.token);
          sessionStorage.setItem("userId", res.data.data._id);

          nav(res.data.data.userType === 1 ? "/admin" : "/");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        setLoad(false);
        toast.error(err.message);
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
        <DotLoader color="#FDC800" size={50} loading={load} />
      ) : (
        <div
          className="shadow-lg p-4 rounded bg-white"
          style={{
            width: "100%",
            maxWidth: "450px",
            opacity: 0.95,
          }}
        >
          <h2 className="text-center mb-4 text-primary">Login  <span style={{ color: "#FDC800" }}></span></h2>
          <form onSubmit={handleForm}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Login
            </button>
          </form>

          <div className="text-center mt-3">
            <p className="mb-0">
              Don't have an account?{" "}
              <Link to="/registration" className="text-decoration-none text-warning fw-bold">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
