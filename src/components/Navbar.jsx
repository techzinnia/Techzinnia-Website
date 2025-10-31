import React, { useState } from "react";

import logo from "../img/TechZinnia-logo.png";
import logob from "../img/bTechZinnia-logo.png";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isIndustryOpen, setIsIndustryOpen] = useState(false);

   const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
    setIsIndustryOpen(false); // Close Industry dropdown if open
  };

  const toggleIndustry = () => {
    setIsIndustryOpen(!isIndustryOpen);
    setIsServicesOpen(false); // Close Services dropdown if open
  };

  const closeNavbar = () => {
    setIsNavbarOpen(false);
    setIsServicesOpen(false);
    setIsIndustryOpen(false);
  };


  return (
    <div className="container-xxl bg-white p-0">
      {/* Navbar & Hero Start */}
      <div className="container-xxl position-relative p-0 z-3">
        <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">
          <div className="container-fluid">
           
            <Link to="/" className="navbar-brand mr-auto">
              <img src={window.innerWidth < 900 ? logob : logo} alt="logo" />
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              onClick={toggleNavbar}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className={`collapse navbar-collapse ${
                isNavbarOpen ? "show" : ""
              } justify-content-end`}
              id="navbarCollapse"
            >
              <div className="navbar-nav">
                <Link to="/" className="nav-item nav-link active" onClick={closeNavbar}>
                  Home
                </Link>
                <Link to="/about" className="nav-item nav-link" onClick={closeNavbar}>
                  About
                </Link>
                {/* <Link ></Link> */}

                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                    onClick={toggleServices}
                  >
                    Services
                  </a>
                  <div className="dropdown-menu m-0">
                    <Link to="/android" className="dropdown-item" onClick={closeNavbar}>
                      Android
                    </Link>
                    <Link to="/mob-app" className="dropdown-item" onClick={closeNavbar}>
                      Mob App
                    </Link>
                    <Link to="/productconsulting" className="dropdown-item" onClick={closeNavbar}>
                      Product Consulting
                    </Link>
                    <Link to="/uiux" className="dropdown-item" onClick={closeNavbar}>
                      UX/UI Design
                    </Link>
                    <Link to="/webdevelopment" className="dropdown-item" onClick={closeNavbar}>
                      Web Development
                    </Link>
                    <Link to="/rpa_development" className="dropdown-item" onClick={closeNavbar}>
                      RPA Development
                    </Link>
                  </div>
                </div>


                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                    onClick={toggleIndustry}
                  >
                    Industry
                  </a>
                  <div className="dropdown-menu m-0">
                    <Link to="/edtech" className="dropdown-item"  onClick={closeNavbar}>
                      EdTEch
                    </Link>
                    <Link to="/fintech" className="dropdown-item"  onClick={closeNavbar}>
                      FinTech
                    </Link>
                    <Link to="/healthtech" className="dropdown-item" onClick={closeNavbar}>
                      HealthTech
                    </Link>
                    <Link to="/nonprofit" className="dropdown-item"  onClick={closeNavbar}>
                      NonProfit
                    </Link>
                  </div>
                </div>
                <Link to="/InternshipProgram" className="nav-item nav-link active" onClick={closeNavbar}>
                  Internships
                </Link>
                {/* <a href="/technology" className="nav-item nav-link">Technology</a> */}
                <Link to="/contact" className="nav-item nav-link" onClick={closeNavbar}>
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
