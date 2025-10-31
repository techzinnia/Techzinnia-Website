import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../boostrap.css";
import "../Navbar.css";
import "./Home.css";
import Certified from "../img/ISO-9001-Certified.png";
import KeyValueItem from "../components/about/KeyValueItem";
import fullstack from "../img/full-stack-developer.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl position-relative p-0">
      <div className="container-xxl py-5 bg-primary hero-header mb-5">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 pt-5">
            <div className="col-12 text-center text-lg-start">
              <h1 className="display-4 text-white animated slideInLeft">
                About Us
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                <li className="">
                    <a className="text-white" href="/">
                      Home
                    </a>
                  </li>
                  {/* <li className=" text-white active" aria-current="page">
                    Page
                  </li> */}
                  <li className=" text-white active" aria-current="page">
                    About
                  </li>
                </ol>
              </nav>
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
                <h1 className="mb-3">Key Values</h1>
              </div>
              <div className="row justify-content-center">
                {/* Key Values Items */}
                <KeyValueItem  
                  iconClass="fa fa-inbox fa-3x  text-white bg-primary p-1 mb-2 rounded"
                  title="Innovation"
                  description="Create new value by leveraging the latest technologies and digital innovations."
                />
                <KeyValueItem  
                  iconClass="fa fa-check-circle fa-3x  text-white bg-primary p-1 mb-2 rounded"
                  title="Quality"
                  description="Quality is at the heart of our commitment and the value we provide to our clients ."
                />
                <KeyValueItem
                  iconClass="fa fa-puzzle-piece fa-3x  text-white bg-primary p-1 mb-2 rounded"
                  title="Creativity"
                  description="Combine engineering and technology with art to create one-of-a-kind digital products."
                />
                <KeyValueItem
                  iconClass="fa fa-handshake fa-3x  text-white bg-primary p-1 mb-2 rounded"
                  title="Respect"
                  description="Always treat clients and colleagues with respect, fostering teamwork, and collaboration."
                />
                <KeyValueItem
                  iconClass="fa fa-users-cog fa-3x  text-white bg-primary p-1 mb-2 rounded"
                  title="Transparency"
                  description="Transparent communication about issues, progress, procedures, and decisions."
                />
              </div>
            </div>
          </div>
          <div className="row g-5 py-5 justify-content-center align-items-center ">
            <div className="col-lg-8 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 ">We bring digital goods to market</h1>
              </div>
              <p className="mb-4">
                Our design and app development team creates stunning, scalable,
                and world-class online and mobile solutions.
              </p>
            </div>
            <div className="col-lg-7 mx-auto">
              <img src={Certified} alt="ISO Certificate" data-aos="zoom-in-up"/>
            </div>
          </div>
          <div className="row g-5 align-items-center">
            <div className="col-lg-7 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2">What we do</h1>
              </div>
              <p className="mb-4">
                We're your technical co-founders: understanding your business,
                tailoring digital solutions, and ensuring success in your
                market.
              </p>
              <p className="mb-4">
                We provide technical expertise, handle the technical side, and
                help you expand your impact and realize your mission.
              </p>
              <p className="mb-4">
                As your partners, we simplify technology, ensure timely
                delivery, and offer strategic advice for branding and
                communication.
              </p>
              <p className="mb-4">
                We adhere to industry standards, delivering high-quality
                products from concept to launch.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={fullstack}
                alt="Full Stack Developer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
