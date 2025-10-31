import React from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="container-fluid bg-primary text-white footer mt-5 pt-5   "
      data-aos="fade-up" 
    >
      <div className="container py-5 px-lg-5 ">
        <div className="row gy-5 gx-4 pt-5 ">
          <div className="col-lg-5 col-md-12">
            <div className="row gy-5 g-4">
              <div className="col-md-6">
                <h5 className="fw-bold text-white mb-4">About Us</h5>
                <Link className="btn btn-link" to="/" onClick={scrollToTop}>
                  Home
                </Link>
                <Link
                  className="btn btn-link"
                  to="/about"
                  onClick={scrollToTop}
                >
                  About Us
                </Link>
                <Link
                  className="btn btn-link"
                  to="/contact"
                  onClick={scrollToTop}
                >
                  Contact Us
                </Link>
              
              </div>

              <div className="col-md-6">
                <h5 className="fw-bold text-white mb-4">Our Services</h5>

                
                <Link
                  className="btn btn-link"
                  to="/webdevelopment"
                  onClick={scrollToTop}
                >
                  Web Development
                </Link>

                <Link
                  className="btn btn-link"
                  to="/android"
                  onClick={scrollToTop}
                >
                  Android Development
                </Link>

                <Link
                  className="btn btn-link"
                  to="/edtech"
                  onClick={scrollToTop}
                >
                  EdTech
                </Link>
                <Link
                  className="btn btn-link"
                  to="/fintech"
                  onClick={scrollToTop}
                >
                  FinTech
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <h5 className="fw-bold text-white mb-4">Get In Touch</h5>
            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-3"></i>Pune
            </p>
            <p className="mb-2">
              <div className="mb-1">
                <i class="fa fa-envelope me-3"></i>
                <a
                  className="text-white"
                  href="mailto:hr@techzinnia.com"
                >
                  hr@techzinnia.com
                </a>
              </div>

              <div className="mb-1">
                <i className="fa-brands fa-linkedin me-3"></i>
                <a
                  className="text-white"
                  href="https://www.linkedin.com/company/techzinnia/"
                >
                  Linkedin
                </a>
              </div>

              <div className="mb-1">
                <i className="fa-brands fa-instagram me-3"></i>
                <a
                  className="text-white"
                  href="https://www.instagram.com/techzinnia?igsh=enNxbnM3cTY5djNr"
                >
                  Instagram
                </a>
              </div>



              <div className="email-icon">
                <i class="fa fa-phone me-3"></i>
                <a className="text-white" href="tel:+917499508882">
                  Call us at +919697982612
                </a>
              </div>

              

            </p>
          </div>
        </div>
      </div>
      <div className="container px-lg-5">
        <div className="copyright">
          <div className="row">
            <div className="col-md-5 text-center text-md-start mb-3 mb-md-0">
              &copy; {new Date().getFullYear()} Designed & Developed By{" "}
              <Link className="border-bottom" to="/" onClick={scrollToTop}>
                TechZinnia
              </Link>
            </div>
            <div className="col-md-5 text-center text-md-start mb-3 mb-md-0">
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
