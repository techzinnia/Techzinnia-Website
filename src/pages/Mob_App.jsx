import React, { useEffect } from "react";
import mobileDevelopmentImage from '../img/services/mobile-development.jpg';
import mobileAppDevelopmentImage from '../img/services/Mobile-App-development.png';
import mobileImage from '../img/services/mobile.jpg';
import AOS from "aos";
import "aos/dist/aos.css";


const Mob_App = () => {
   
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);


  return (
    <div className="container-xxl bg-white p-0">

    {/* Hero Section */}
      <div class="container-xxl position-relative p-0">
        <div className="container-xxl py-5 bg-primary hero-header mb-5">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 pt-5">
              <div className="col-12 text-center text-lg-start">
                <h1 className="display-4 text-white animated slideInLeft">
                  Mobile App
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

      <div className="container-xxl domain" style={{ marginTop: '90px', marginBottom: '-43px' }}>
      <div className="container px-lg-5">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="section-title position-relative text-center mx-auto mb-4 pb-4 " 
            data-aos="fade-up"
            style={{ maxWidth: '600px' }}>
              <h1 className="mb-3">Mobile App Development</h1>
            </div>
            <div className="col-lg-12">
              <img src={mobileDevelopmentImage} alt="Mobile Development" data-aos="zoom-in-up" />
            </div>

            <div className="row g-3 py-5 "  data-aos="fade-up">
              <div className="col-lg-6">
                <img src={mobileAppDevelopmentImage} alt="Mobile App Development" />
              </div>
              <div className="col-lg-6 ps-lg-5">
                <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                  <h3 className="fw-bold mb-0">
                    What exactly is Mobile App Development?
                  </h3>
                </div>
                <div className="row gy-3 gx-5">
                  <p>
                    The process of creating software programs that run and are
                    utilized on mobile devices such as mobile phones and
                    tablet computers is known as mobile app development.
                  </p>
                  <p>
                    Platforms like Unity, Rails for Ruby, Appery, Flutter,
                    and Swiftic are commonly used to create mobile apps. And,
                    as we all know, apps fulfil a wide range of user demands,
                    including entertainment, charitable, and social functions,
                    as well as lifestyle, productivity, and financial
                    management.
                  </p>
                </div>
              </div>
            </div>

            <div className="row g-3 py-5  justify-content-center"  data-aos="fade-up">
              <div className="col-lg-8 ps-lg-5">
                <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                  <h3 className="fw-bold mb-0">
                    How may TechZinnia mobile app development
                    services benefit your business?
                  </h3>
                </div>
                <div className="row gy-3 gx-5">
                  <p>
                    TechZinnia assists businesses in the design,
                    development, and scaling of attractive, user-centric
                    mobile apps. We employ an iterative and comprehensive
                    approach that includes strategy, user research, design,
                    and software development. And we do it correctly the first
                    time.
                  </p>
                </div>
              </div>
            </div>

            <div className="row g-3 py-5  justify-content-center"  data-aos="fade-up">
              <div className="col-lg-12 ps-lg-5">
                <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                  <h3 className="fw-bold mb-0">Deliverables</h3>
                </div>
                <div className="row border border-dark">
                  <div className="col-lg-6 px-4 py-4">
                    <h5 className="mb-2">High-Fidelity Designs</h5>
                    <li className="mb-4">
                      We create a pixel-perfect blueprint of the application
                      experience
                    </li>
                  </div>
                  <div className="col-lg-6 px-4 py-4">
                    <h5 className="mb-2">Application & Server Code bases</h5>
                    <li className="mb-4">
                      We establish your intellectual property, hosted on
                      Github, BitBucket or GitLab
                    </li>
                  </div>
                  <div className="col-lg-6 px-4 py-4">
                    <h5 className="mb-2">Administrative Dashboard</h5>
                    <li className="mb-4">
                      We enable you to view data, gather insights and carry
                      out help-desk tasks
                    </li>
                  </div>
                  <div className="col-lg-6 px-4 py-4">
                    <h5 className="mb-2">Play Store Submission</h5>
                    <li className="mb-4">
                      We guide app submission & acceptance, and build your
                      Google Play store page
                    </li>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-3 py-5 justify-content-center"  data-aos="fade-up">
              <div className="col-lg-12">
                <img src={mobileImage} alt="Mobile" />
              </div>
              <div className="col-lg-10 ps-lg-5">
                <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                  <h3 className="fw-bold mb-0">
                    Mobile App Development Project Plan:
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
                    Finally, we arrive at mobile app development. We employ
                    our rigorous results, tactics, and high-fidelity
                    wireframes in development to deliver exactly what you
                    envisioned and agreed upon. To ensure functionality and
                    seamless development, we create the front- and back-end in
                    parallel modules and finish with comprehensive testing.
                  </p>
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

export default Mob_App;
