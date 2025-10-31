import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import "../boostrap.css";
import "../Navbar.css";
import "./Home.css";
import androideducators from "../img/services/android-educators.png";
import android2Img from "../img/services/android-2.png";
import AndroidDeveloperImg from "../img/services/Android-Developer.png";
import androidImg from "../img/services/android.png";

import AOS from "aos";
import "aos/dist/aos.css";

const Android = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl bg-white p-0">
      {/* Navbar & Hero Start */}
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  Android App
                </h1>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                    <li className="">
                      <a className="text-white" href="/">
                        Home
                      </a>
                    </li>
                    <li
                      className=" text-white active"
                      aria-current="page"
                    >
                      Service
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="container-xxl domain py-5"
        style={{ marginTop: "90px", marginBottom: "-43px" }}
      >
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4  "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">Android App Development</h1>
              </div>
              {/* Add other content here */}
              <div  className="col-lg-12">
                <img src={androideducators} data-aos="zoom-in-up" />
              </div>
              {/* Other  */}
              <div className="row g-3 py-5 " data-aos="fade-up">
                <div className="col-lg-6">
                  <img src={android2Img} alt="Android 2" />
                </div>
                <div className="col-lg-6 ps-lg-5 text-center">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      What exactly is Android App Development?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      Android app development is the process of creating mobile
                      applications that operate on Google's Android operating
                      system, namely on Android smartphones, tablets, and
                      e-readers. Android apps are created in the programming
                      languages Kotlin, Java, and C++.
                    </p>
                  </div>
                </div>
              </div>
              {/* Other  */}
              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-10 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      How long does it take to develop an Android App?
                    </h3>
                  </div>
                  <div className="col-lg-12 py-4">
                    <img src={AndroidDeveloperImg} alt="Android Developer" />
                  </div>
                  <div>
                    <p>
                      The timetable for Android App Development varies based on
                      the project's scale and complexity. Android app
                      development at TechZinnia normally takes between 3
                      weeks and 5 months.
                    </p>
                    <p>
                      The TechZinnia methodology follows a four-phase
                      development structure:-
                    </p>
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                        <b>1 to 2 weeks for discovery</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          During which we perform a stakeholder discovery
                          workshop as well as our own research to evaluate your
                          product concept, market, competitors, company goals,
                          and users.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>1–8 weeks for design</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Using a user-centered design approach that includes
                          stakeholder brand discovery calls, user research,
                          usability testing, and high-fidelity prototype and
                          design.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>Development time: 1 to 16 weeks</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Creating the app based on specifications agreed upon
                          with TechZinnia and your stakeholders.
                        </li>
                        <li className="mb-4">
                          To ensure functionality and seamless development, we
                          employ simultaneous development of the front-end and
                          back-end in modules.
                        </li>
                        <li className="mb-4">
                          We have weekly check-ins to keep you updated on
                          progress and to collect screen-by-screen feedback.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>1 to 2 weeks for QA testing</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Thorough system testing to ensure that your Android
                          app performs and functions flawlessly.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {/* Other  */}
              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-12 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">Deliverables</h3>
                  </div>
                  <div className="row border border-dark">
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">High-Quality Design</h5>
                      <ul>
                        <li className="mb-4">
                          We design a pixel-perfect blueprint of the app
                          experience.
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">
                        Application and Server code bases
                      </h5>
                      <ul>
                        <li className="mb-4">
                          We create your intellectual property, which will be
                          hosted on Github, BitBucket, or GitLab.
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Administrative Dashboard</h5>
                      <ul>
                        <li className="mb-4">
                          We provide you the ability to view data, collect
                          insights, and perform help-desk duties.
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Play Store Submission</h5>
                      <ul>
                        <li className="mb-4">
                          We guide app submission & acceptance, and build your
                          Google Play store page
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {/* Other  */}
              <div
                className="row g-3 py-5 justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-10 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      How can I publish my Android app to the Google Play Store?
                    </h3>
                  </div>
                  <div className="col-lg-10">
                    <img src={androidImg} alt="Android" />
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                      TechZinnia adheres to the following web development best practices:-
                      </p>
                      <ol>
                        <li className="mb-4">
                          Create a developer account in the Google Play
                          interface and connect it to your Google Wallet
                          Merchant Account.
                        </li>
                        <li className="mb-4">Begin an application</li>
                        <li className="mb-4">
                          Make a listing for your Android app in the App Store.
                        </li>
                        <li className="mb-4">
                          Files should be uploaded (App bundle or APK)
                        </li>
                        <li className="mb-4">
                          Determine your Android app pricing and distribution by
                          rating your content.
                        </li>
                        <li className="mb-4">
                          Launch your Android application!!
                        </li>
                      </ol>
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

export default Android;
