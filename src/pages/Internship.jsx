import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../boostrap.css";
import "../Navbar.css";
import "./Home.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Internship = () => {
   

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl position-relative p-0 ">
      <div className="container-xxl py-5 bg-primary hero-header mb-5 ">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 pt-5">
            <div className="col-12 text-center text-lg-start">
              <h1 className="display-4 text-white animated slideInLeft">
              Internship Journey: Elevate Your Career, Expand Your Mind!
              </h1>
              {/* <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                <li className="">
                    <a className="text-white" href="/">
                      Home
                    </a>
                  </li>
                  <li className=" text-white active" aria-current="page">
                    Page
                  </li>
                  <li className=" text-white active" aria-current="page">
                    About
                  </li>
                </ol>
              </nav> */}
            </div>
          </div>
        </div>
      </div>

      {/* TIme pass */}
      <div className="modal fade" id="searchModal" tabIndex="-1">
        <div className="modal-dialog modal-fullscreen">
          <div
            className="modal-content"
            style={{ background: "rgba(29, 40, 51, 0.8)" }}
          >
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn bg-white btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body d-flex align-items-center justify-content-center">
              <div className="input-group" style={{ maxWidth: "600px" }}>
                <input
                  type="text"
                  className="form-control bg-transparent border-light p-3"
                  placeholder="Type search keyword"
                />
                <button className="btn btn-light px-4">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4  "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">INTERNSHIPS WE OFFER</h1>
              </div>
             

<div className="row gy-5 gx-4 items-center w-full">
            <div className="col-lg-4 col-md-6 " data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fa fa-share-alt text-white"></i>
                </div>

                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">Web Develpoment</h4>
                </div>
                <div className="text-center border-bottom p-4">
                  <Link to="https://forms.gle/pbWvZWxu1acESivV8" className="btn btn-secondary px-4 py-2" >
                  Join us
                  </Link>
                </div>
              </div>
            </div>
            

            <div className="col-lg-4 col-md-6" data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fa fa-server text-white"></i>
                </div>
                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">Java Developer</h4>
                 
                </div>
                <div className="text-center border-bottom p-4">
                  <Link
                    to="https://forms.gle/rXGC7qU5QcekoB4z5"
                    className="btn btn-secondary px-4 py-2" 
                  >
                    Join us
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 " data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fas fa-mobile text-white"></i>
                </div>
                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">Python Developer</h4>
                 
                </div>
                <div className="text-center border-bottom p-4">
                  <Link  to="https://forms.gle/wbgzSXhY35NJB9GJ6" className="btn btn-secondary px-4 py-2"  >
                    Join us
                  </Link>
                </div>
              </div>
            </div>


          
            <div className="col-lg-4 col-md-6 " data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fas fa-mobile text-white"></i>
                </div>
                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">Android Development</h4>
                 
                </div>
                <div className="text-center border-bottom p-4">
                  <Link  to="https://forms.gle/oNxpozCHdLoZYJxi9" className="btn btn-secondary px-4 py-2"  >
                    Join us
                  </Link>
                </div>
              </div>
            </div>


            
            <div className="col-lg-4 col-md-6 " data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fas fa-mobile text-white"></i>
                </div>
                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">UI/UX Design</h4>
                 
                </div>
                <div className="text-center border-bottom p-4">
                  <Link  to="https://forms.gle/dPf8GSTuLYnGfg3PA" className="btn btn-secondary px-4 py-2" >
                  Join us
                  </Link>
                </div>
              </div>
            </div>

           

           




          </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Internship;
