import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
const Other = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl domain mb-5 " style={{ marginTop: "90px" }}>
      <div className="container px-lg-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className="section-title position-relative text-center mx-auto mb-4 pb-4 wow "
              data-aos="fade-up"
              style={{ maxWidth: "600px" }}
            >
              <h1 className="mb-3">
                Welcome to <br />
                TechZinnia
              </h1>
              <p className="mb-1 text-center">
                We create intuitive digital experiences that drive real results.
                <br></br>Let's elevate your brand online
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Other;
