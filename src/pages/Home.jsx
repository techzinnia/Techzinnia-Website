import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../boostrap.css";
import "../Navbar.css";
import "./Home.css";
import "../animate.css";
import hero from "../img/hero.png";
import Other from "../components/Other";
import computer from "../img/computer.jpg";
import software from "../img/TechZinnia_software.png";
import GetTouch from "../components/GetTouch";
// import video from "../img/tech.mp4";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";


const Home = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <>
      <div className=" timepass container-xxl py-5 bg-primary hero-header mb-5  z-0">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5">
            <div className="col-lg-6 pt-5 text-center text-lg-start">
              <h1 className="display-4 text-white mb-4 animated slideInLeft text-center">
                WE GROW BRANDS ONLINE
              </h1>
              <p className="text-white animated slideInLeft text-center">
                CUSTOM WEBSITES, BRANDING & DIGITAL MARKETING SOLUTIONS
              </p>
              <div className="text-center mt-4">
                {/* <a
                  href="/contact"
                  className="btn  btn-secondary py-sm-3 px-sm-5 me-3 animated slideInLeft "
                >
                  REQUEST A QUOTE
                </a> */}

                <Link
                  to="/contact"
                  className="btn btn-secondary py-sm-3 px-sm-5 me-3 animated slideInLeft"
                >
                  REQUEST A QUOTE
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center text-lg-start">
              <img className="img-fluid animated zoomIn" src={hero} alt="" />
            </div>
          </div>
        </div>
      </div>

      <Other />

      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center ">
                <h1 className="mb-2">We bring digital goods to market.</h1>
              </div>
              <p className="mb-4">
                Our team of design and app development experts crafts beautiful,
                scalable, and world-class web and mobile solutions.
              </p>
              <p className="mb-4">
                We contribute technical experience and create subject expertise
                to supplement yours; we manage the technical side of things
                while you focus on growing your impact and achieving your
                objective.
              </p>
            </div>
            <div className="col-lg-6">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={software}
                alt="TechZinnia"
              />
            </div>
          </div>
        </div>
      </div>

      {/* <div className="container align-items-center videodiv"  data-aos="fade-up">
        <div className="video-wrapper">
          <video controls>
            <source src={video} type="video/mp4" />
            <source src="movie.ogg" type="video/ogg" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div> */}

      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div
            className="section-title position-relative text-center mx-auto mb-5 pb-4 "
            data-aos="fade-up"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-3">Our Service</h1>
            <p className="mb-1"></p>
          </div>
          <div className="row gy-5 gx-4">
            <div className="col-lg-4 col-md-6 " data-aos="fade-up">
              <div className="position-relative shadow rounded border-top border-5 border-secondary">
                <div
                  className="d-flex align-items-center justify-content-center position-absolute top-0 start-50 translate-middle bg-primary rounded-circle"
                  style={{ width: "45px", height: "45px", marginTop: "-3px" }}
                >
                  <i className="fa fa-share-alt text-white"></i>
                </div>
                <div className="text-center border-bottom p-4 pt-5">
                  <h4 className="fw-bold">UI/UX Design</h4>
                  <p className="mb-0">
                    Designing your user’s journey throughout their entire use of
                    your app or website...
                  </p>
                </div>
                <div className="text-center border-bottom p-4">
                  <Link to="/uiux" className="btn btn-secondary px-4 py-2" onClick={scrollToTop}>
                    Check More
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
                  <h4 className="fw-bold">Web Development</h4>
                  <p className="mb-0">
                    Web development is the process of building
                    websites/web-based applications..
                  </p>
                </div>
                <div className="text-center border-bottom p-4">
                  <Link
                    to="/webdevelopment"
                    className="btn btn-secondary px-4 py-2" onClick={scrollToTop}
                  >
                    Check More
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
                  <h4 className="fw-bold">Android</h4>
                  <p className="mb-0">
                    Android app development is the process of building mobile
                    applications....
                  </p>
                </div>
                <div className="text-center border-bottom p-4">
                  <Link  to="/android" className="btn btn-secondary px-4 py-2" onClick={scrollToTop} >
                    Check More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div
            className="section-title position-relative text-center mx-auto mb-5 pb-4 "
            data-aos="fade-up"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-3">We provide service in some industry</h1>
            <p className="mb-1"></p>
          </div>
          <div className="row g-5 comparison position-relative">
            <div className="col-lg-6 pe-lg-5">
              <div className="row gy-3 gx-5 ">
                <div className="col-sm-6  text-center" data-aos="zoom-in-up">
                  <i className="fa fa-graduation-cap fa-3x text-white bg-primary mb-3 rounded "></i>
                  {/* <i className="fa fa-graduation-cap fa-3x text-primary mb-3" style="background: linear-gradient(219.3deg, rgb(149, 0, 199) 4.7%, rgb(130, 0, 226) 22.9%, rgb(95, 0, 199) 43.2%, rgb(70, 0, 199) 63.9%, rgb(5, 0, 199) 85.1%, rgb(0, 95, 199) 106.8%) !important;"></i> */}

                  <h5 className="fw-bold">EdTech</h5>
                  <p>
                    We serve as your technical partner to develop your EdTech
                    web-based or mobile application
                  </p>
                </div>
                <div className="col-sm-6  text-center" data-aos="zoom-in-up">
                  <i className="fa fa-money-check fa-3x text-white bg-primary mb-3 rounded "></i>
                  <h5 className="fw-bold">FinTech</h5>
                  <p>
                    A financial technology application that integrates modern
                    technologies with financial services.
                  </p>
                </div>
                <div className="col-sm-6  text-center" data-aos="zoom-in-up">
                  <i className="fa fa-plus fa-3x text-white bg-primary mb-3 rounded"></i>
                  <h5 className="fw-bold">HealthTech</h5>
                  <p>
                    The process of producing medical apps and the procedures
                    that support the healthcare system.
                  </p>
                </div>
                <div className="col-sm-6  text-center" data-aos="zoom-in-up">
                  <i className="fa fa-industry fa-3x text-white bg-primary mb-3 rounded"></i>
                  <h5 className="fw-bold">NonProfit</h5>
                  <p>
                    A powerful tool for nonprofit organizations to help them
                    advance their missions and increase their influence.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 ps-lg-5">
              <img
                src={computer}
                alt="Industrial Service"
                data-aos="zoom-in-up"
              />
            </div>
          </div>
        </div>
      </div>

      {/* <Technology/> */}

      <GetTouch />
    </>
  );
};

export default Home;
