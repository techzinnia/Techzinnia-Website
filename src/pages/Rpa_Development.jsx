
import rpa from "../img/services/rpa.png";
import rpadeveloper from "../img/services/rpa-developer.jpg";
import rpaservices from "../img/services/rpa-services.png";
import rpas from "../img/services/rpa.jpg";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Rpa_Development = () => {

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
                  RPA Development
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

        <div className="container px-lg-5">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4 "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">RPA Development</h1>
              </div>
              <div className="col-lg-12">
                <img src={rpa} alt="RPA Image"
                data-aos="zoom-in-up" />
              </div>

              {/* Other code */}
              <div className="row g-3 py-5 "  data-aos="fade-up">
                <div className="col-lg-6">
                  <img src={rpadeveloper} alt="RPA Developer" />
                </div>
                <div className="col-lg-6 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      So, what exactly is RPA Development?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      TechZinnia strives to assist our clients in enabling
                      digital transformation via the use of intelligent process
                      automation technologies. We study and assess your
                      repetitive manual operations to identify critical
                      activities to automate and assist our customers in
                      designing and developing unique RPA solutions tailored to
                      their individual requirements. Our automation specialists
                      can offer you with comprehensive information about various
                      automation solutions and assist you in selecting the ideal
                      one for you.
                    </p>
                    <p>
                      You can be confident that RPA will help you by increasing
                      turnaround time, meeting regulatory standards, minimizing
                      human mistakes, improving customer experience, lowering
                      overall costs, and allowing you to scale the processes to
                      match your company needs.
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
                    <h3 className="fw-bold mb-0">RPA Development Services</h3>
                  </div>
                  <div className="col-lg-12 py-4">
                    <img src={rpaservices} alt="RPA Services" />
                  </div>
                  <div>
                    <p>
                      Our bespoke RPA services enable you to reduce countless
                      administrative activities and generate enhanced
                      operational efficiency, allowing you to focus on the core
                      of your business more efficiently.
                    </p>
                  </div>

                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                        <b>RPA Consulting Services: </b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Using process discovery and task mining techniques,
                          our professionals assess your business needs, identify
                          challenges, and create bespoke solutions.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>RPA Bot Development:</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                        TechZinnia is a renowned RPA creation firm that
                          specializes in bespoke Bot development. Our RPA
                          Developers will assist you in designing, developing,
                          and deploying unique bots customized to your business
                          requirements.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>Desktop Automation Services:</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Desktop Automation Services: With our desktop
                          automation solutions, you can automate repetitive,
                          manual, routine, and high-volume processes.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>Personalized Automation Solutions:</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Personalized Automation Solutions: You've come to the
                          correct place. Our RPA team can help you discover
                          possible automated processes, plan and propose how
                          automation would solve your business needs, and
                          implement solutions to help you achieve your next
                          business objective.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>RPA Integration Services:</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          Integrate your processes and bots with ERP platforms,
                          CRMs, CMSs, and other digital infrastructure. We
                          intend to integrate numerous IT systems and
                          consolidate them into a centralized system.
                        </li>
                      </ul>
                      <p className="mb-4">
                        <b>RPA Support & Maintenance Services:</b>
                      </p>
                      <ul>
                        <li className="mb-4">
                          We offer full-service RPA support and maintenance,
                          including updates, bot improvements, bug fixes,
                          troubleshooting, and RPA workflow optimization.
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
                <div className="col-lg-12 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">RPA Advantages</h3>
                  </div>
                  <p>
                    RPA can streamline the workflow process and prepare your
                    organization to tackle obstacles, regardless of the size of
                    your company or sector. Consider RPA to be a firm employee
                    who can execute normal, repetitive, and high-volume jobs
                    flawlessly. Robotic Process Automation (RPA) is a virtual
                    employee that can execute high-volume, repetitive activities
                    in the same way that people do. They are only intended to
                    imitate human workers.
                  </p>
                  <div className="row border border-dark">
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">1. Cost Saving:</h5>
                      <p className="mb-4">
                        Throughout their business model, all contemporary firms
                        strive to reduce operating expenses. As a result, our
                        RPA systems are safe and efficient, allowing you to save
                        money and time.
                      </p>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">2. Better Client Service:</h5>
                      <p className="mb-4">
                        We place a high value on customer satisfaction. So, too,
                        do our RPA systems. To improve our client services and
                        replies, we remove any human mistakes at work.
                      </p>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">3. Improved Compliance:</h5>
                      <p className="mb-4">
                        Data recording, achievement, and historical data
                        recording is a key requirement of a well-established
                        firm or organization. Our RPA systems strive to ensure
                        your compliance with our services and to support you in
                        every way possible in the event of a setback.
                      </p>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">4. Self-Improvement:</h5>
                      <p className="mb-4">
                        With current developments all around, our RPA systems
                        assist you in keeping your business or organization up
                        to date.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-10 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">Our Expertise</h3>
                  </div>
                  <div className="col-lg-10">
                    <img src={rpas} alt="RPA" />
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="col-lg-6">
                      <div className="medium">
                        <h5 className="mb-4">Process Automation:-</h5>
                        <ol>
                          <li className="mb-4">
                            Screen and data scraping from a website.
                          </li>
                          <li className="mb-4">
                            Desktop, online, and GUI automation.
                          </li>
                          <li className="mb-4">
                            Automation of workflow and state machines.
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="medium">
                        <h5 className="mb-4">Intelligent Automation:-</h5>
                        <ol>
                          <li className="mb-4">
                            Document comprehension and processing.
                          </li>
                          <li className="mb-4">
                            Excel files must be processed.
                          </li>
                          <li className="mb-4">Read and process email.</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rpa_Development;
