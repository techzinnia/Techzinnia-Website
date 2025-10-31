import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import HealthcareImage from "../../img/industry/healthcare.png"; // Import the image
import HealthCareImage from "../../img/industry/health_care.png"; // Import the first image
import HealthCareClipartImage from "../../img/industry/healthcare-clipart.png";

const HealthTech = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl bg-white p-0">
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  HealthTech App
                </h1>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                    <li className="">
                      <a className="text-white" href="/">
                        Home
                      </a>
                    </li>
                    <li className=" text-white active" aria-current="page">
                      Industry
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* domain inforamtion */}
      <div className="container-xxl domain mb-5" style={{ marginTop: "90px" }}>
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4 "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">HealthTech App Development</h1>
                <p className="mb-1">
                  We develop elegant, scalable, and world-class HealthTech apps
                  with our extensive HealthTech knowledge, disrupting the
                  digital health market and propelling your goal.
                </p>
              </div>
            </div>
            <div className="col-lg-10">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={HealthcareImage} // Use the imported image variable here
                alt="Healthcare"
              />
            </div>
          </div>
        </div>
      </div>

      {/* about inforamtion */}

      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div className="row g-5 py-4 align-items-center">
            <div className="col-lg-7 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  What is the definition of HealthTech App Development?
                </h1>
              </div>
              <p className="mb-4">
                HealthTech app development (also known as E-Health, Digital
                Health, Telemedicine, or Mobile Health) is the process of
                creating medical apps and the systems that support the
                healthcare system.
              </p>
              <p className="mb-4">
                Technology is used in a variety of ways in healthcare, from
                enhancing patient care and tracking and administering therapy to
                optimizing medical organization processes and enabling access to
                patient-provider communication.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={HealthCareImage} // Use the first imported image variable here
                alt="Health Care"
              />
            </div>
          </div>

          <div className="row g-5 py-4 align-items-center">
            <div className="col-lg-7 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  The Advantages of Developing Custom Healthcare Software
                </h1>
              </div>
              <p className="mb-4">
                Custom healthcare software development has several advantages.
                For starters, your company owns the license and product. This
                means no huge yearly or perpetual license fees, no third-party
                dependencies, and no hours of listening to elevator music when
                calling customer service during malfunctions or system failures.
              </p>
              <p className="mb-4">
                Furthermore, custom healthcare software is exactly that: custom.
                That is, it is specifically adapted to the needs and procedures
                of the user and organization, as opposed to the inflexible,
                off-the-shelf solutions that are available, and whose workflows
                may actually hinder—rather than streamline—processes.
              </p>
              <p className="mb-4">
                Finally, because the system is tailored specifically to your
                firm, it may be lot easier to adapt and learn. System-adaptation
                burnout is at an all-time high for healthcare practitioners, and
                by developing custom healthcare software, your users will find
                it more intuitive and user-friendly because it was designed just
                for them.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={HealthCareClipartImage} // Use the second imported image variable here
                alt="Healthcare Clipart"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center ">
            <div className="col-lg-12 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  HealthTech App Development <br />
                  vs
                  <br />
                  HealthTech Web Development
                </h1>
              </div>
              <div className="row ">
                <div className="col-lg-5 px-4 py-4 border">
                  <h4 className="mb-2 text-center">
                    Development of HealthTech Apps
                  </h4>
                  <p className="mb-4">
                    The development of mobile apps allowing users—both patients
                    and providers—to interact, track progress, and give therapy
                    is known as healthcare app development.
                  </p>
                </div>
                <div className="col-lg-5 px-4 py-4 border">
                  <h4 className="mb-2 text-center">
                    Web Development for HealthTech
                  </h4>
                  <p className="mb-4">
                    Healthcare web development may also give hospitals and
                    clinics with complicated technical infrastructure to review
                    and preserve patient data, track costs, and manage workers,
                    resources, and equipment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center">
            <div className="col-lg-9 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  HealthTech Software Development Services at TechZinnia
                </h1>
              </div>
              <p className="mb-4">
                A healthcare business should choose software development
                services since they will have far greater control over the
                development process and the result they obtain.
              </p>
              <p className="mb-4">
                This includes dictating the features and workflow, designing a
                product that is just perfect for them, and optimizing their
                operations with a solution targeted to the consumers they know
                well.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthTech;
