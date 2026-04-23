import { Link } from "react-router-dom";
 export default function Footer() {
    return (
      <>
        {/* ============================================*/}
        {/* <section> begin ============================*/}
        <section className="bg-secondary">
          <div className="container">
            <div className="row">
              <div className="col-12 col-sm-12 col-lg-6 mb-4 order-0 order-sm-0">
                <a className="text-decoration-none" href="#">
                  <img src="assets/img/gallery/footer-logo.png" height={51} alt="" />
                </a>
                <p className="text-light my-4">
                  {" "}
                  <i className="fas fa-map-marker-alt me-3" />
                  <span className="text-light">1500 Treat Ave, Suite 200 &nbsp;</span>
                  <a className="text-light" href="tel:+604-680-9785">
                    +604-680-9785
                  </a>
                  <br />
                  San Francisco, CA 94110
                </p>
                <p className="text-light">
                  {" "}
                  <i className="fas fa-envelope me-3"> </i>
                  <a className="text-light" href="mailto:vctung@outlook.com">
                    vctung@outlook.com{" "}
                  </a>
                </p>
                <p className="text-light">
                  {" "}
                  <i className="fas fa-phone-alt me-3" />
                  <a className="text-light" href="tel:1-800-800-2299">
                    1-800-800-2299 (Support)
                  </a>
                </p>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mb-3 order-2 order-sm-1">
                <h5 className="lh-lg fw-bold mb-4 text-light font-sans-serif">
                  Community{" "}
                </h5>
                <ul className="list-unstyled mb-md-4 mb-lg-0">
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Learners
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Partners
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Developers
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Beta Testers
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Translators
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Blog
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Tech Blog
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Teaching Center
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mb-3 order-3 order-sm-2">
                <h5 className="lh-lg fw-bold text-light mb-4 font-sans-serif">
                  Informations
                </h5>
                <ul className="list-unstyled mb-md-4 mb-lg-0">
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      About
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Pricing
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Blog
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Careers
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mb-3 order-3 order-sm-2">
                <h5 className="lh-lg fw-bold text-light mb-4 font-sans-serif">
                  {" "}
                  More
                </h5>
                <ul className="list-unstyled mb-md-4 mb-lg-0">
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Press
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Investors
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Terms
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Privacy
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Help
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Accessibility
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Contact
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Articles
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Directory
                    </a>
                  </li>
                  <li className="lh-lg">
                    <a className="text-200" href="#!">
                      Affiliates
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* end of .container*/}
        </section>
        {/* <section> close ============================*/}
        {/* ============================================*/}
        <section className="py-0" style={{ marginTop: "-5.8rem" }}>
          <div className="container bg-primary">
            <div className="row justify-content-md-between justify-content-evenly py-4">
              <div className="col-12 col-sm-8 col-md-6 col-lg-auto text-center text-md-start">
                <p className="fs--1 my-2 fw-bold">
          
                </p>
              </div>
              <div className="col-12 col-sm-8 col-md-6">
                <p className="fs--1 my-2 text-center text-md-end">
                  {" "}
                  Made with&nbsp;
                  <svg
                    className="bi bi-suit-heart-fill"
                    xmlns="http://www.w3.org/2000/svg"
                    width={12}
                    height={12}
                    fill="#EB6453"
                    viewBox="0 0 16 16"
                  >
                    <path d="M4 1c2.21 0 4 1.755 4 3.92C8 2.755 9.79 1 12 1s4 1.755 4 3.92c0 3.263-3.234 4.414-7.608 9.608a.513.513 0 0 1-.784 0C3.234 9.334 0 8.183 0 4.92 0 2.755 1.79 1 4 1z" />
                  </svg>
                  &nbsp;by&nbsp;
                  <a
                    className="fw-bold text-900"
                    href="https://themewagon.com/"
                    target="_blank"
                  >
                    Anamika Sharma{" "}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </>
  
  
    )
  }