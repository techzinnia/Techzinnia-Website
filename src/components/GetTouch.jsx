import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import android from "../img/android-developer.png";
import { Link } from "react-router-dom";

const GetTouch = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="container-xxl py-5">
      <div className="container px-lg-5">
        <div className="row g-5 bottom">
          <div className="col-lg-5">
            <img
              className="img-fluid flex-shrink-0"
              src={android}
              data-aos="zoom-in-up"
              alt="Android Developer"
            />
          </div>
          <div className="col-lg-7" data-aos="zoom-in-up">
            <h1 className="mb-3">Let’s develop something awesome together.</h1>
            <p className="mb-3">
              We help you build beautifully and scale successfully.
            </p>

            <Link to="/contact" onClick={scrollToTop}>
              <button
                type="button"
                className="btn btn-primary bg-secondary border-0 rounded"
              >
                Get in Touch
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetTouch;
