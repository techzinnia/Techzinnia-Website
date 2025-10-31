import React, { useEffect } from "react";
import web_developer_Hero from "../img/services/web_developer.png";
import web_developer from "../img/services/Web-development.png";
import webdiff from "../img/services/web-developer-vs-designer.png";

import AOS from "aos";
import "aos/dist/aos.css";
const Web_Development = () => {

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
                  Web Development
                </h1>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                    <li className="">
                      <a className="text-white" href="/">
                        Home
                      </a>
                    </li>
                    <li className=" text-white active" aria-current="page">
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
        className="container-xxl domain"
        style={{ marginTop: "90px", marginBottom: "90px" }}
      >
        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4 "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">Web Development</h1>
              </div>
              <div className="col-lg-12">
                <img src={web_developer_Hero} alt="Web Developer" data-aos="zoom-in-up"/>
              </div>

              <div className="row g-3 py-5 "  data-aos="fade-up">
                <div className="col-lg-6">
                  <img src={web_developer} alt="Web Development" />
                </div>
                <div className="col-lg-6 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      So, what exactly is web development?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      The process of creating websites or web-based applications
                      is referred to as web development. Web development is
                      frequently done using CMS technologies like WordPress or
                      programming languages like HTML, React, Java, or
                      Objective-C.
                    </p>
                    <p>
                      Web development benefits businesses and organizations by
                      providing a platform for connecting with people, building
                      brand recognition, selling items, and even providing
                      products through web-based apps.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-10 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      What is the Web Development Methodology?
                    </h3>
                  </div>
                  <div>
                    <p>Our normal web development procedure is as follows:-</p>
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                        <b>1 to 2 weeks for Discovery</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Organizing an internal stakeholder session to better
                          understand your product vision and business objectives
                        </li>
                        <li className="mb-4">
                          To validate assumptions, research your industry,
                          competitive landscape, and end-users.
                        </li>
                        <li className="mb-4">
                          Developing a data-driven, strong product and market
                          entry plan
                        </li>
                        <li className="mb-4">
                          Creating key performance indicators (KPIs) to measure
                          success
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>1–8 weeks for Design</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Using user-centered design concepts to create your
                          website or web-based application
                        </li>
                        <li className="mb-4">
                          Brand discovery calls, user research, and usability
                          testing
                        </li>
                        <li className="mb-4">
                          Creating and delivering high-fidelity prototypes and
                          designs
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>1 to 16 weeks for Development Time</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Developing the website or web-based app in accordance
                          with our finalized specifications
                        </li>
                        <li className="mb-4">
                          Building the front- and back-ends in simultaneous
                          development using modules
                        </li>
                        <li className="mb-4">
                          Weekly check-ins to guarantee openness, keep you
                          informed, and solicit input
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>1 to 2 weeks for QA Testing</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Before launching your website or web-based
                          application, conduct system testing to guarantee it
                          runs smoothly.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-12">
                  <img src={webdiff} alt="Web Development vs Web Design" />
                </div>
                <div className="col-lg-12 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      Web Design vs. Web Development
                    </h3>
                  </div>
                  <div className="row">
                    <div className="col-lg-5 px-4 py-4 mx-4 border">
                      <h4 className="mb-2">Web Development</h4>
                      <p className="mb-4">
                        The process of creating a website or a web-based
                        application. Web development is the process of designing
                        and developing the functionality of a website or web
                        application in its back- and front-ends, hosting the
                        website, and carrying out all of the technical
                        activities that allow the website to work.
                      </p>
                    </div>
                    <div className="col-lg-5 px-4 py-4 mx-4 border">
                      <h4 className="mb-2">Web Design</h4>
                      <p className="mb-4">
                        Involves the layouts, information architecture,
                        workflows, colour schemes, typography, and visual
                        components that guide and enhance the user experience of
                        a website or web application.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5 justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-12 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">Deliverables</h3>
                  </div>
                  <div className="row border border-dark">
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">High-Quality Designs</h5>
                      <li className="mb-4">
                        We design a pixel-perfect blueprint of the app
                        experience.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">
                        Code Bases for Application and Server
                      </h5>
                      <li className="mb-4">
                        We create your intellectual property, which is hosted on
                        GitHub, Bit Bucket, or GitLab.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">
                        Dashboard for Administrative Purposes
                      </h5>
                      <li className="mb-4">
                        We provide you the ability to view data, collect
                        insights, and perform help-desk duties.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Submission to the Play Store</h5>
                      <li className="mb-4">
                        We assist with app submission and approval, as well as
                        the creation of your Google Play store page.
                      </li>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5 justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-7">
                  <img src={web_developer} alt="Web Development" />
                </div>
                <div className="col-lg-10 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      Best Practices for Web Development
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                        TechZinnia adheres to the following web development best
                        practices:-
                      </p>
                      <ol>
                        <li className="mb-4">
                          Maintaining transparency in development; input is a
                          two-way street.
                        </li>
                        <li className="mb-4">
                          Using frameworks and validated open-source to avoid
                          reinventing the wheel and save costs and timelines.
                        </li>
                        <li className="mb-4">
                          Maintaining a consistent, user-centered design that
                          adheres to industry standards. This manner, we can
                          develop a functionally and graphically personalized
                          experience for your users.
                        </li>
                        <li className="mb-4">
                          Creating and designing for accessibility, mobility,
                          and responsibility in an era where websites are
                          increasingly visited via mobile devices.
                        </li>
                        <li className="mb-4">
                          Writing outstanding syntactic code that is efficient,
                          sustainable, and scalable. We want our inventions to
                          help you and your in-house team with future
                          development and modifications, not impede them.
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

export default Web_Development;
