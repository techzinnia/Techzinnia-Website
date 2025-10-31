import React, { useEffect } from "react";

import uiux from "../img/services/UIUX1-2.png";
import uihero from "../img/services/UI-UX-011.png";
import practices from "../img/services/ui-ux.png.png";
import AOS from "aos";
import "aos/dist/aos.css";

const UI_UX = () => {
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
                  UX/UI Design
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
                <h1 className="mb-3">UX/UI Design</h1>
              </div>
              <div className="col-lg-12">
                <img src={uihero} alt="UX/UI Design" data-aos="zoom-in-up"/>
              </div>

              <div className="row g-3 py-5 "  data-aos="fade-up">
                <div className="col-lg-6">
                  <img src={uiux} alt="UX/UI Design" />
                </div>
                <div className="col-lg-6 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">
                      So, what exactly is UX/UI Design?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      UX/UI Design is the process of creating the user
                      experience and user interface. Or, in other words,
                      creating your user's journey across their whole experience
                      with your app or website.
                    </p>
                    <p>
                      The navigation, information architecture, workflow, and
                      heuristics of your product are all common parts of UX/UI
                      design. This should all be done while ensuring that all of
                      these pieces adhere to consistent and relatable branding
                      that includes a look and feel targeted to your users.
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
                    <h3 className="fw-bold mb-0">UX Design vs UI Design</h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p>
                      UX Design includes everything from usability, navigation,
                      and workflow to aesthetics and even customer service. Your
                      objective is to make your app as simple and effortless to
                      use as possible, delivering your solution in the most
                      personalized and effective way possible.
                    </p>
                    <p>
                      Because UI Design is a component of UX, the two are
                      sometimes confused. However, UI is a vital, stand-alone
                      component of your program. Color schemes and typography
                      influence usability; branding and aesthetics entice users;
                      and buttons, photos, text entry fields, and animations
                      improve the user experience and conversion.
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
                      <h5 className="mb-2">Information Architecture</h5>
                      <ul>
                        <li className="mb-4">
                          For element placement, we construct site maps and
                          content hierarchies.
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Flow Maps</h5>
                      <ul>
                        <li className="mb-4">
                          We establish the flow—backend and frontend—of
                          interaction with the product.
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">Design System</h5>
                      <ul>
                        <li className="mb-4">
                          We create a set of design standards and components to
                          guide efficient design
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6 px-4 py-4">
                      <h5 className="mb-2">
                        Low-Fidelity & High-Fidelity Wireframes
                      </h5>
                      <ul>
                        <li className="mb-4">
                          We create and map out the product's appearance, feel,
                          and functionality.
                        </li>
                      </ul>
                    </div>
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
                      What is the process of UX/UI Design?
                    </h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <ul>
                      <li className="mb-4">
                        <b>Define the issue:</b> Before we can begin designing,
                        we must first understand why we are doing so. This can
                        only be accomplished by thoroughly comprehending the
                        issue at hand.
                      </li>
                      <li className="mb-4">
                        <b>Define our users clearly:</b> We need to identify who
                        we are fixing the problem for. The contextual issues
                        customers may experience in their daily lives might
                        assist us understand how to make our product perform
                        best for them. And, while we uncover these things via
                        study, we must precisely describe them before we begin
                        developing.
                      </li>
                      <li className="mb-4">
                        <b>Ideate:</b> As the lowest quality versions of the
                        product we're constructing, we use design methods like
                        narrative mapping and sitemaps. Before we get into
                        things like page layout and UI, these assist us
                        comprehend the product's complexity and hash out crucial
                        problems.
                      </li>
                      <li className="mb-4">
                        <b>
                          Define the main feature set that will best solve the
                          current problem:
                        </b>{" "}
                        We utilize user stories to narrow in on what important
                        and eliminate the fluff that distracts from the core
                        experience after we understand the essential
                        functionality.
                      </li>
                      <li className="mb-4">
                        <b>Low-fidelity wire-frames:</b> Once we grasp the
                        product's direction and overall structure, we begin to
                        imagine how these real pages would appear. At this
                        point, we're both attempting to figure out things like
                        layout and content placement. However, this level also
                        serves as the next complexity filter. Here, we can begin
                        to have a clearer sense of all of the material and
                        sub-pages that will be required.
                      </li>
                      <li className="mb-4">
                        <b>Wireframes/design system with high fidelity:</b> At
                        this point, we've assembled all of the components in all
                        of their fidelity and intricacy. We create technologies
                        that make modifications and then hand them off to
                        developers who can create pages that can be used in
                        usability assessments.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div
                className="row g-3 py-5  justify-content-center"
                data-aos="fade-up"
              >
                <div className="col-lg-10">
                  <img src={practices} alt="Best UX/UI Practices" />
                </div>
                <div className="col-lg-8 ps-lg-5">
                  <div className="section-title position-relative mx-auto mb-4 pb-4 text-center">
                    <h3 className="fw-bold mb-0">Best UX/UI Practices</h3>
                  </div>
                  <div className="row gy-3 gx-5">
                    <p className="mb-4">
                      We adhere to the following UX/UI best practices:
                    </p>
                    <ul>
                      <li className="mb-4">
                        Developing user stories early on.
                      </li>
                      <li className="mb-4">
                        Before diving into a project, map out its complexity.
                      </li>
                      <li className="mb-4">
                        Constantly focused on the product goals as well as the
                        design.
                      </li>
                      <li className="mb-4">
                        Recognizing that design is only one step of development
                        and that we are not separate from our development team.
                      </li>
                      <li className="mb-4">
                        Limiting our focus and making what we focus on matter.
                      </li>
                    </ul>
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

export default UI_UX;
