import { useState } from "react";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const notify = () => toast("Thanks!");

  const [from_name, setName] = useState("");
  const [from_email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    notify();
    setName("");
    setEmail("");
    setMessage("");

    emailjs
      .sendForm("service_bwwuzoa", "template_kn2czkh", form.current, {
        publicKey: "TCuyVMAII5aoVUKLm",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="container-xxl position-relative p-0">
      {/* Hero Section */}
      <div className="container-xxl py-5 bg-primary hero-header mb-5">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 pt-5">
            <div className="col-12 text-center text-lg-start">
              <h1 className="display-4 text-white animated slideInLeft">
                Contact Us
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center justify-content-lg-start animated slideInLeft gap-4">
                  <li className="">
                    <a className="text-white" href="/">
                      Home
                    </a>
                  </li>
                  {/* <li className="">
                    <a className="text-white" href="/">
                      Pages
                    </a>
                  </li> */}
                  <li
                    className="breadcrumb-item text-white active"
                    aria-current="page"
                  >
                    Contact
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="searchModal" tabIndex="-1">
        <div className="modal-dialog modal-fullscreen">
          <div
            className="modal-content"
            style={{ background: "rgba(29, 40, 51, 0.8)" }}
          >
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn bg-white btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body d-flex align-items-center justify-content-center">
              <div className="input-group" style={{ maxWidth: "600px" }}>
                <input
                  type="text"
                  className="form-control bg-transparent border-light p-3"
                  placeholder="Type search keyword"
                />
                <button className="btn btn-light px-4">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto ">
        <div className="container px-lg-5">
          <section className="contact" id="contact">
            <div class="container">
              <div class="heading text-center" data-aos="fade-up">
                <h2>
                  Customer
                  <span> Support </span>
                </h2>
                <h5>GROW WITH US!</h5>
                <br></br>
              </div>
              <div className="row flex content-center" 
 data-aos="fade-up">
                <div className="col-md-3  ">
                  <div class="title">
                    <h3>Contact For Any Query</h3>
                  </div>
                  <div class="content">
                    
                    {/* <div class="info">
                      <i class="fas fa-mobile-alt"></i>
                      <h4 class="d-inline-block">
                        PHONE :<br></br>
                        <span>+919697982612</span>
                      </h4>
                    </div> */}
                    <div class="info">
    <a href="tel:+917499508882">
        <i class="fas fa-mobile-alt"></i>
        <h4 class="d-inline-block">
            PHONE :<br></br>
            <span>+919697982612</span>
        </h4>
    </a>
</div>


                    <a href="mailto:hr@techzinnia.com">
                    <div class="info">
                      <i class="far fa-envelope"></i>
                      <h4 class="d-inline-block">
                        EMAIL :<br></br>
                        <span>hr@techzinnia.com</span>
                      </h4>
                    </div>
                    </a>
                     
                     <a href="https://www.linkedin.com/company/techzinnia/">
                    <div class="info">
                      {/* <i class="fas fa-map-marker-alt"></i> */}
                      
                      <i className="fa-brands fa-linkedin me-3"></i>
                      <h4 class="d-inline-block">
                        Linkedin :<br></br>
                        <span>TechZinnia</span>
                      </h4>
                    </div>
                    </a>

                    <div class="info">
                      <i class="fas fa-map-marker-alt"></i>
                      <h4 class="d-inline-block">
                        ADDRESS :<br></br>
                        <span>Pune 411028. MH. INDIA</span>
                      </h4>
                    </div>

                  </div>
                </div>

                <div class="col-md-6">
                  <form ref={form} onSubmit={sendEmail}>
                    <div class="row">
                      <div class="col-sm-12">
                        <input
                          type="text"
                          class="form-control"
                          placeholder="Name"
                          name="from_name"
                          value={from_name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div class="col-sm-12">
                        <input
                          type="email"
                          class="form-control"
                          placeholder="Email"
                          name="from_email"
                          value={from_email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div class="form-group">
                      <textarea
                        class="form-control"
                        rows="5"
                        id="comment"
                        placeholder="Message"
                        name="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>

                    <button class="btn btn-block" type="submit">
                      {/* onSubmit={notify}   */}
                      Send Now!
                    </button>
                    <ToastContainer />
                  </form>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
