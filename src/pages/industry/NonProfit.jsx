import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import nonprofitImage from "../../img/industry/no-profit.png";
import nonprofitDevelopmentImage from "../../img/industry/Nonprofit-1.png";
import nonProfitImage from "../../img/industry/noprofit.jpg";
import nonProfitWebImage from "../../img/industry/non-profit.png";

const NonProfit = () => {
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
                  Nonprofit App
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
                <h1 className="mb-3 text-center">Nonprofit App Development</h1>
                <p className="mb-1 text-center">Your mission is critical.</p>
                <p className="mb-1 ">
                  That is why we collaborate with NGOs like yours to develop
                  attractive applications that will help you achieve your
                  objectives and grow your influence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* about information */}
      <div className="container-xxl py-5">
        <div className="container px-lg-5">
          <div className="row g-5 py-4 text-center align-items-center">
            <div className="col-lg-7" data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center  ">
                  What exactly is a Nonprofit App?
                </h1>
              </div>
              <p className="mb-4 ">
                Nonprofit applications are a valuable tool for nonprofit
                organizations to help them advance their goals and grow their
                influence. Nonprofits may enhance donor conversion, promote
                awareness, and manage volunteers, to mention a few benefits of
                having stunning applications and websites.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={nonprofitImage}
                alt="Nonprofit App"
              />
            </div>
          </div>
          <div className="row g-5 py-4 align-items-center  ">
            <div className="col-lg-7  " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 align-items-center text-center ">
                  What exactly is Nonprofit App Development?
                </h1>
              </div>
              <p className="mb-4">
                Nonprofit app development services assist organizations in
                developing online and mobile applications that they can use to
                increase traffic and awareness, build fundraising funnels, and
                manage volunteers. TechZinnia charitable app development
                services include everything from designing and implementing apps
                to defining brand and product strategies.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={nonprofitDevelopmentImage}
                alt="Nonprofit App Development"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center">
            <div className="col-lg-9 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  How can we create a non-profit app?
                </h1>
              </div>
              <p className="mb-4">
                The process of creating a non-profit app begins with rigorous
                donor, visitor, and user research, which allows us to obtain a
                thorough grasp of your numerous target personas. We also work
                with you to establish domain expertise—what your nonprofit's
                goals are, and what elements and knowledge base will contribute
                to its success.
              </p>
              <p className="mb-4">
                For example, if it's a medical app for first responders, we
                learn the vital information you need to transmit to your users
                inside and out. If your organization is an environmental
                nonprofit, we will research until we drop to grasp the issues at
                hand—so that we can assist you in maximizing your efforts and
                delivering your solution.
              </p>
              <p className="mb-4">
                In our Strategy Phase, we expand on our strong, data-driven
                discoveries to pinpoint the most effective strategy to
                accelerate your purpose and scale your impact using technology.
                The Strategy Phase comprises developing product and brand
                strategies for your app or website that are suited to your
                audience. We also decide on the key performance indicators
                (KPIs) that will be used to monitor your success and confirm our
                assumptions through research and user testing.
              </p>
              <p className="mb-4">
                We personalize your app or website's workflow, design, and
                contribution funnel to your users and activists during our UX
                Design and Visual Design Phases. We connect these components
                through consistent, trustworthy, and compelling branding. We
                assist you in clearly communicating your goal.
              </p>
              <p className="mb-4">
                Finally, we begin the Development Phase, when we make our
                high-fidelity wire-frames a reality. We secure the integrity and
                functionality of your nonprofit's app or website during
                development by using parallel, module-based development and
                continuous testing.
              </p>
            </div>
            <div className="col-lg-10">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={nonProfitImage}
                alt="Nonprofit App"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center">
            <div className="col-lg-9 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  What are the advantages of custom non-profit website
                  development?
                </h1>
              </div>
              <p className="mb-4">
                To generate enthusiasm, raise contributions, and recruit
                volunteers, NGOs must build trust and create user-friendly
                platforms. This is when specialized nonprofit web development
                comes into play.
              </p>
              <p className="mb-4">
                Your organization may properly express its message to visitors
                with specialized nonprofit web development. This communication
                includes anything from establishing trust via consistent message
                and security to assisting your contributors in completely
                understanding the importance of your cause using visuals,
                videos, and even simulations.
              </p>
              <p className="mb-4">
                Using bespoke nonprofit web development also means having
                user-friendly online and mobile applications that are
                specifically customized to your target audience. Making it more
                convenient for people to give, participate, and remain engaged.
              </p>
            </div>
            <div className="col-lg-10">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={nonProfitWebImage}
                alt="Nonprofit Web Development"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonProfit;
