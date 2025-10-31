import React, { useEffect } from "react";
import computer from "../img/computer.jpg"
import hero from "../img/hero.png"
import AOS from "aos";
import "aos/dist/aos.css";

const ProductConsulting = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);
  return (
    <div className="container-xxl bg-white p-0">
      {/* Hero Section */}
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  Product Consulting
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
        className="container-xxl domain"
        style={{ marginTop: "90px", marginBottom: "90px" }}
      >
        <div className="container px-lg-5 ">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div
                className="section-title position-relative text-center mx-auto mb-4 pb-4 "
                data-aos="fade-up"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="mb-3">Product Strategy Advice</h1>
              </div>
              <div className="col-lg-7 mx-auto  ">
                <img src={computer} alt="Computer" data-aos="zoom-in-up" />
              </div>

              <div className="row g-3 py-5 "  data-aos="fade-up">
                <div className="col-lg-6 justify-content-center">
                  <img src={hero} alt="Hero" />
                </div>
                <div className="col-lg-6 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      What exactly is Product Strategy Consulting?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      The process of integrating your product concept with your
                      consumer demand, business model, and go-to-market strategy
                      is known as product strategy. It comprises analyzing your
                      market and target personas, as well as deciding on your
                      technological platforms, product roadmaps, and
                      distribution methods.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5 justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-8 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      Product plan for my business-to-business(B2B) go-to-market
                      approach
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      B2B goods, applications, and websites necessitate a
                      different approach to marketing than B2C products. Your
                      B2B go-to-market strategy will be crucial not only for new
                      goods, but also for entering new markets and launching new
                      products—and it will not be one-size-fits-all.
                    </p>
                    <p>
                      Many of your teams will be involved, ranging from price
                      and distribution decision-makers to partnerships, product,
                      product marketing, marketing, and customer service.
                    </p>
                    <p>
                      An effective B2B go-to-market strategy, on the other hand,
                      may raise your subscriber attach rate and revenue, develop
                      brand recognition and reputation, increase conversion
                      rates, improve traction, and minimize churn.
                    </p>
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
                      <h5 className="mb-2">MVP Scope and Feature Set</h5>
                      <li className="mb-4">
                        We assist you in strategizing your most valuable
                        features for a wonderful MVP.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Roadmaps</h5>
                      <li className="mb-4">
                        We plan out your product roadmap to prime your project
                        for success.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Timeline of Implementation</h5>
                      <li className="mb-4">
                        We provide you with estimates and a timetable for
                        development and launch.
                      </li>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Product Specs</h5>
                      <li className="mb-4">
                        We define the product specifications for design and
                        development.
                      </li>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-8 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      How may TechZinnia assist my company in
                      determining product-market fit?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                       TechZinnia assists you in preparing your product
                      to optimize product-market fit. We do rigorous market and
                      user research to ensure that your product and its features
                      exactly match customer demands and current demand.
                    </p>
                    <p>
                      We establish that the market and verticals you’re entering
                      are primed for your success, and we help you define the
                      KPIs to measure your success—or inform further iterations.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-8 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      Mobile App Development Project Plan
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      We have a solid approach in place at TechZinnia
                      for planning, research, and strategy for our mobile app
                      development projects. We spend obsessively in planning to
                      ensure that we are tackling the correct challenges on the
                      proper timescales.
                    </p>
                    <p>
                      We begin with a planning and research phase to gain a
                      thorough grasp of your industry, users, and value
                      proposition. We define the measures and key performance
                      indicators that will drive our success. Extensive user
                      research, usability testing, and competitive analysis are
                      used to develop our product and brand strategies. And we
                      constantly test our assumptions.
                    </p>
                    <p>
                      Then we go on to UX design and then graphic design to
                      personalize the functionality, appearance, and feel of
                      your mobile app to your consumers. We begin with
                      low-fidelity wireframes and progress to high-fidelity
                      wireframes that depict exactly how your app will appear
                      and perform.
                    </p>
                    <p>
                      Finally, we arrive to mobile app development. We employ
                      our rigorous results, tactics, and high-fidelity
                      wireframes in development to deliver exactly what you
                      envisioned and agreed upon. To ensure functionality and
                      seamless development, we create the front- and back-end in
                      parallel modules and finish with comprehensive testing.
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
                      When is my product idea ready for app development?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <div className="medium">
                      <p className="mb-4">
                        Your product idea is ready for app development once
                        you’ve done extensive market and user research and
                        validated the demand and need for your app.
                      </p>
                      <p className="mb-4">
                        You should also ask yourself some basic questions, such
                        as:-
                      </p>
                      <ol>
                        <li className="mb-4">
                          What is the business case and problem statement behind
                          my app's value proposition?
                        </li>
                        <li className="mb-4">
                          What are the advantages of my app for my users?
                        </li>
                        <li className="mb-4">Who is my intended audience?</li>
                        <li className="mb-4">
                          Does my app concept have successful marketing and
                          distribution channels that my target audience can
                          access?
                        </li>
                        <li className="mb-4">
                          Is my market study and projected income sufficient to
                          warrant development?
                        </li>
                      </ol>
                      <p>
                        Once you have those answers — assuming they confirm your
                        expectations — you can begin contacting professional app
                        development companies. They should use your research and
                        domain experience to inform your product strategy, as
                        well as offer their own.
                      </p>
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

export default ProductConsulting;
