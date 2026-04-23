import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function AdminHeader() {
  const nav = useNavigate();
  const isLogin = sessionStorage.getItem("isLogin");

  const [dropdowns, setDropdowns] = useState({
    course: false,
    subject: false,
    flashcard: false,
  });

  const refs = {
    course: useRef(),
    subject: useRef(),
    flashcard: useRef(),
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      for (const key in refs) {
        if (refs[key].current && !refs[key].current.contains(e.target)) {
          setDropdowns((prev) => ({ ...prev, [key]: false }));
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    Swal.fire({
      title: "You are about to logout?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout!",
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.clear();
        nav("/login");
        Swal.fire("Logged out!", "You have been logged out.", "success");
      }
    });
  };

  const dropdownData = [
    {
      name: "Courses",
      key: "course",
      links: [
        { to: "/admin/course", label: "Add Course" },
        { to: "/admin/managecourse", label: "Manage Courses" },
      ],
    },
    {
      name: "Subjects",
      key: "subject",
      links: [
        { to: "/admin/subject", label: "Add Subject" },
        { to: "/admin/managesubject", label: "Manage Subjects" },
      ],
    },
    
    
    {
      name: "Flashcards",
      key: "flashcard",
      links: [
        { to: "/admin/flashcard", label: "Add Flashcard" },
        { to: "/admin/manageflashcard", label: "Manage Flashcards" },
      ],
    },
    
    
  ];

  return (
    <>
  <section className="bg-primary py-2 d-none d-sm-block">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-auto d-none d-lg-block">
                  <p className="my-2 fs--1">
                    <i className="fas fa-map-marker-alt me-3" />
                    
                    <span>1600 Amphitheatre Parkway, CA 94043 </span>
                  </p>
                </div>
                <div className="col-auto ms-md-auto order-md-2 d-none d-sm-block">
                  <ul className="list-unstyled list-inline my-2">
                    <li className="list-inline-item">
                      <a className="text-decoration-none" href="#!">
                        <i className="fab fa-facebook-f text-900" />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a className="text-decoration-none" href="#!">
                        <i className="fab fa-pinterest text-900" />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a className="text-decoration-none" href="#!">
                        <i className="fab fa-twitter text-900" />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a className="text-decoration-none" href="#!">
                        <i className="fab fa-instagram text-900"> </i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-auto">
                  <p className="my-2 fs--1">
                    <i className="fas fa-envelope me-3" />
                    <a className="text-900" href="mailto:vctung@outlook.com">
                      vctung@outlook.com{" "}
                    </a>
                  </p>
                </div>
              </div>
            </div>
            {/* end of .container*/}
          </section>
    
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            <img src="/assets/img/gallery/logo-n.png" alt="Logo" height={45} />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
            aria-controls="navbarMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item px-2">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              {dropdownData.map((item) => (
                <li className="nav-item dropdown px-2" ref={refs[item.key]} key={item.key}>
                  <a
                    className="nav-link dropdown-toggle"
                    href="#!"
                    onClick={(e) => {
                      e.preventDefault();
                      setDropdowns((prev) => ({
                        ...prev,
                        [item.key]: !prev[item.key],
                      }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {item.name}
                  </a>
                  <ul
                    className={`dropdown-menu${dropdowns[item.key] ? " show" : ""}`}
                    style={{ position: "absolute" }}
                  >
                    {item.links.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          className="dropdown-item"
                          to={link.to}
                          onClick={() =>
                            setDropdowns((prev) => ({ ...prev, [item.key]: false }))
                          }
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}

              <li className="nav-item px-2">
                {isLogin ? (
                  <button
                    onClick={logout}
                    className="btn btn-primary order-1 order-lg-0"
                  >
                    Logout
                  </button>
                ) : (
                  <Link to="/login" className="btn btn-outline-primary fw-semibold">
                    Login
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
