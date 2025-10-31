import OnlineEducationImage from "../../img/industry/OnlineEducation.png";
import education from "../../img/industry/education.jpg"; // Import the first image
import Education2Image from "../../img/industry/education-2.png"; // Import the second image
import Education3Image from "../../img/industry/education-3.jpg";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const EdTech = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="container-xxl bg-white p-0">
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  EdTech App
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

      {/* domain information */}
      <div className="container-xxl domain mb-5" style={{ marginTop: "90px" }}>
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4 "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">EdTech App Development</h1>
                <p className="mb-1">
                  We create elegant, scalable, and world-class EdTech solutions
                  to help organizations like yours expand and accelerate their
                  educational impact.
                </p>
              </div>
            </div>
            <div className="col-lg-12">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={OnlineEducationImage}
                alt="Online Education"
              />
            </div>
          </div>
        </div>
      </div>
      {/* about information */}
      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div className="row g-5 py-4 align-items-center">
            <div className="col-lg-7 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  So, what exactly is an EdTech app?
                </h1>
              </div>
              <p className="mb-4">
                An EdTech app (short for "education technology") is a mobile
                application that supports, facilitates, and improves education
                by merging technology with learning concepts.
              </p>
              <p className="mb-4">
                Learning management systems (LMS; utilized in corporate,
                private, and academic contexts), self-led learning (i.e.,
                independent language study), academic management platforms, and
                educator-student-peer communication portals are some EdTech app
                concepts. Furthermore, the EdTech sector is rising, with
                investments in EdTech nearly tripling between 2015 and 2018,
                with global mobile education spending expected to increase by
                $10 billion year on year in 2020.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={education}
                alt="Education"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center align-items-center">
            <div className="col-lg-8 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  What do EdTech App Development services entail?
                </h1>
              </div>
              <p className="mb-4">
                TechZinnia EdTech app development services imply that we act as
                your technical partner in the creation of your EdTech web-based
                or mobile application, from concept and product strategy to
                design and software development. We go through the following
                steps with your app:
              </p>
              <p className="mb-4">
                During the <b>Discovery Phase</b>, we combine our learned
                knowledge in designing EdTech apps with subject expertise to
                supplement yours. We design a good and verified product and
                commercial plan together.
              </p>
              <p className="mb-4">
                Then we go on to the <b>Design Phase</b>, where we do extensive
                primary and secondary research and incorporate industry best
                practices into your app idea.
              </p>
              <p className="mb-4">
                We next go on to the <b>Development Phase</b>, where we create
                your app to specification utilizing a parallel, module-based
                build process that assures seamless functionality.
              </p>
              <p className="mb-4">
                Finally, during our <b>QA Phase</b>, we do extensive testing to
                guarantee that your EdTech app performs and looks just as you
                planned.
              </p>
            </div>
            <div className="col-lg-10">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={Education2Image}
                alt="Education 2"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center align-items-center">
            <div className="col-lg-9 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  Best Practices for EdTech Mobile App Development
                </h1>
              </div>
              <div className="medium">
                <p className="mb-4">
                  We adhere to the following best practices for EdTech Mobile
                  App Development:
                </p>
                <ol>
                  <li className="mb-4">
                    Deep study into user personas and learning concepts to
                    develop an EdTech app that promotes learning and engagement.
                  </li>
                  <li className="mb-4">
                    Strong security to secure users' personal information, as
                    well as adherence to minor federal and state privacy
                    regulations.
                  </li>
                  <li className="mb-4">
                    Users will be interested and motivated if the design is
                    interactive.
                  </li>
                  <li className="mb-4">
                    Integration with LMS, SIS, and OPM platforms is seamless.
                  </li>
                  <li className="mb-4">
                    Use of artificial intelligence to accurately personalize the
                    learning experience to the user and their progress, as well
                    as add support resources (Q&A chat boxes).
                  </li>
                </ol>
              </div>
            </div>
            <div className="col-lg-10">
              <img
                className="img-fluid"
                data-aos="zoom-in-up"
                src={Education3Image}
                alt="Education 3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EdTech;
