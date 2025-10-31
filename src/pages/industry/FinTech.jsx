import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import FinancesImage from "../../img/industry/finances.jpg";

import Finance1Image from "../../img/industry/finance-1.jpg"; // Import the first image
import Finance2Image from "../../img/industry/finance-2.jpg"; // Import the second image
import FinanceImage from "../../img/industry/finance.jpg";

const FinTech = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="container-xxl bg-white p-0">
      <div class="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  FinTech App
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
                <h1 className="mb-3">FinTech App Development</h1>
                <p className="mb-1">
                  You're transforming a financial process, and we're here to
                  assist you create a beautiful product that will set you up for
                  success.
                </p>
              </div>
            </div>
            <div className="col-lg-10 border">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={FinancesImage} // Use the imported image variable here
                alt="Finances"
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
                  So, what exactly is a FinTech app?
                </h1>
              </div>
              <p className="mb-4">
                A FinTech app (also known as financial technology) is a software
                program that blends modern technology with financial services,
                providing both B2B and B2C customers with greater accessibility,
                flexibility, and mobility in their financial lives.
              </p>
              <p className="mb-4">
                Apps for mobile banking, mobile payments, stock trading, and
                investment management are popular examples of FinTech apps.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={Finance1Image} // Use the first imported image variable here
                alt="Finance 1"
              />
            </div>
          </div>

          <div className="row g-5 py-4 align-items-center">
            <div className="col-lg-7 " data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  What do FinTech App Development services entail?
                </h1>
              </div>
              <p className="mb-4">
                FinTech app development services are those that are offered to
                assist entrepreneurs or firms in creating and innovating FinTech
                apps. TechZinnia offers full-stack services, which include
                everything from research, product and branding strategy, to
                design, development, and testing, or a maintenance structure.
              </p>
            </div>
            <div className="col-lg-5">
              <img
                className="img-fluid"
                data-aos="zoom-in-up"
                src={Finance2Image} // Use the second imported image variable here
                alt="Finance 2"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center">
            <div className="col-lg-9" data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  How much does it cost to develop a FinTech app?
                </h1>
              </div>
              <p className="mb-4">
                The cost of bespoke FinTech app and web development varies
                according on the project's complexity.
              </p>
              <p className="mb-4">
                However, we always start with a deep dive call to completely
                understand and determine the full scope, budget, and timetable
                of any project.
              </p>
            </div>

            <div className="col-lg-10">
              <img
                className="img-fluid "
                data-aos="zoom-in-up"
                src={FinanceImage} // Use the third imported image variable here
                alt="Finance"
              />
            </div>
          </div>

          <div className="row g-5 py-4 justify-content-center">
            <div className="col-lg-9" data-aos="fade-up">
              <div className="section-title position-relative mb-4 pb-4 text-center">
                <h1 className="mb-2 text-center">
                  Best Practices for FinTech Software Development
                </h1>
              </div>
              <div className="medium">
                <p className="mb-4">
                  We adhere to the following FinTech software development best
                  practices:
                </p>
                <ol>
                  <li className="mb-4">
                    Creating robust anti-money laundering (AML) policies and
                    following rigorously to AML regulations.
                  </li>
                  <li className="mb-4">
                    Creating a user-centered design that yet adheres to CFPB
                    legal standards to safeguard consumers (your users).
                  </li>
                  <li className="mb-4">
                    Keeping up with digital-only banking, which is
                    revolutionizing the financial industry and will very
                    certainly interact with your product.
                  </li>
                  <li className="mb-4">
                    Increasing consumer trust in a highly sensitive business by
                    proving compliance with regulations, tight privacy and
                    security standards, and consistent branding, UX/UI design,
                    and message.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinTech;
