import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Header() {
  const nav = useNavigate();
  const isLogin = sessionStorage.getItem("isLogin") === "true";
  const userType = sessionStorage.getItem("userType");

  const [dropdowns, setDropdowns] = useState({});
  const refs = useRef({});

  useEffect(() => {
    const handleClickOutside = (e) => {
      Object.entries(refs.current).forEach(([key, ref]) => {
        if (ref && !ref.contains(e.target)) {
          setDropdowns((prev) => ({ ...prev, [key]: false }));
        }
      });
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    Swal.fire({
      title: "Logout?",
      text: "You will be logged out.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.clear();
        nav("/login");
        Swal.fire("Logged out!", "", "success");
        window.location.reload(); // Reload to reset header
      }
    });
  };

  const menu = [
    { name: "Home", link: "/" },
    ...(isLogin
      ? [
          {
            name: "Materials",
            key: "material",
            links: [
              { to: "/material", label: "Add" },
              { to: "/managematerial", label: "Manage" },
            ],
          },
          {
            name: "Playlists",
            key: "playlist",
            links: [
              { to: "/playlist", label: "Add" },
              { to: "/manageplaylist", label: "Manage" },
              { to: "/viewplaylist", label: "View" },
            ],
          },
          {
            name: "Flashcards",
            key: "flashcard",
            links: [
              { to: "/flashcarditem", label: "Add" },
              { to: "/manageflashcarditem", label: "Manage" },
              { to: "/viewflashcarditem", label: "View" },
            ],
          },
          {
            name: "Requests",
            key: "request",
            links: [
              { to: "/request", label: "Add" },
              { to: "/managerequest", label: "Manage" },
              { to: "/viewrequest", label: "View" },
            ],
          },
          { name: "Profile", link: "/profile" },
        ]
      : []),
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <section className="bg-warning py-2 d-none d-sm-block">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-auto d-none d-lg-block">
              <p className="my-2 fs--1">
                <i className="fas fa-map-marker-alt me-3" />
                <span>InsightShare</span>
              </p>
            </div>
            <div className="col-auto ms-md-auto order-md-2 d-none d-sm-block">
              <ul className="list-unstyled list-inline my-2">
                <li className="list-inline-item">
                  <a className="text-decoration-none" href="#!">
                    <i className="fab fa-facebook-f text-dark" />
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="text-decoration-none" href="#!">
                    <i className="fab fa-pinterest text-dark" />
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="text-decoration-none" href="#!">
                    <i className="fab fa-twitter text-dark" />
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="text-decoration-none" href="#!">
                    <i className="fab fa-instagram text-dark"> </i>
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-auto">
              <p className="my-2 fs--1">
                <i className="fas fa-envelope me-3" />
                <a
                  className="text-dark"
                  href="mailto:anamikasankhyan23@gmail.com"
                >
                  anamikasankhyan23@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Navbar */}
      <nav
        className="navbar navbar-expand-lg sticky-top"
        style={{
          background: "#fff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
      >
        <div className="container">
          <Link className="navbar-brand fw-bold text-warning" to="/">
            ✨ InsightShare
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul
              className="navbar-nav ms-auto d-flex align-items-center"
              style={{ gap: "20px" }}
            >
              {menu.map((item, idx) => {
                if (item.link) {
                  return (
                    <li className="nav-item" key={idx}>
                      <Link
                        to={item.link}
                        className="nav-link fw-semibold"
                        style={{ fontSize: "15px" }}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                } else {
                  return (
                    <li
                      key={idx}
                      className="nav-item dropdown"
                      ref={(el) => (refs.current[item.key] = el)}
                    >
                      <span
                        className="nav-link dropdown-toggle fw-semibold"
                        style={{ fontSize: "15px", cursor: "pointer" }}
                        onClick={() =>
                          setDropdowns((prev) => ({
                            ...prev,
                            [item.key]: !prev[item.key],
                          }))
                        }
                      >
                        {item.name}
                      </span>
                      <ul
                        className={`dropdown-menu ${
                          dropdowns[item.key] ? "show" : ""
                        }`}
                        style={{
                          minWidth: "180px",
                          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
                          borderRadius: "8px",
                        }}
                      >
                        {item.links.map((l, i) => (
                          <li key={i}>
                            <Link
                              to={l.to}
                              className="dropdown-item"
                              onClick={() =>
                                setDropdowns((prev) => ({
                                  ...prev,
                                  [item.key]: false,
                                }))
                              }
                            >
                              {l.label} {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }
              })}

              <li className="nav-item">
                {isLogin ? (
                  <button
                    onClick={logout}
                    className="btn btn-primary order-1 order-lg-0"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="btn btn-outline-warning fw-semibold"
                  >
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
