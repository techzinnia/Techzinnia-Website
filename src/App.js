import logo from "./logo.svg";
import "./App.css";

import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Android from "./pages/Android";
import Mob_App from "./pages/Mob_App";
import ProductConsulting from "./pages/ProductConsulting";
import UI_UX from "./pages/UI_UX";
import Web_Development from "./pages/Web_Development";
import Rpa_Development from "./pages/Rpa_Development";
import EdTech from "./pages/industry/EdTech";
import FinTech from "./pages/industry/FinTech";
import HealthTech from "./pages/industry/HealthTech";
import NonProfit from "./pages/industry/NonProfit";
import Technology from "./components/Technology";
import Internship from "./pages/Internship";

function App() {
  return (
    // <ReactWOW

    <div className=" container-xxl position-relative  bg-white ">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>

        <Route path="/InternshipProgram" element={<Internship />}></Route>

        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/android" element={<Android />}></Route>
        <Route path="/mob-app" element={<Mob_App />}></Route>
        <Route
          path="/productconsulting"
          element={<ProductConsulting />}
        ></Route>
        <Route path="/uiux" element={<UI_UX />}></Route>
        <Route path="/webdevelopment" element={<Web_Development />}></Route>
        <Route path="/rpa_development" element={<Rpa_Development />}></Route>
        <Route path="/edtech" element={<EdTech />}></Route>
        <Route path="/fintech" element={<FinTech />}></Route>
        <Route path="/healthtech" element={<HealthTech />}></Route>
        <Route path="/nonprofit" element={<NonProfit />}></Route>
        <Route path="/technology" element={<Technology />}></Route>
      </Routes>

      <Footer />
      <div>
        <a
          href="https://wa.me/+917499508882?text=Hi TechZinnia Team ,I would like to know about your Services."
          target="_blank"
          className="btn-whatsapp-pulse btn-whatsapp-pulse-border "
        >
          <i class="fab fa-whatsapp"></i>
        </a>
      </div>

      {/* instagram */}
      {/* <div>
        <a
          href="https://www.instagram.com/techzinnia?igsh=enNxbnM3cTY5djNr"
          target="_blank"
          class="btn-instagram btn-whatsapp-pulse btn-whatsapp-pulse-border  "
        >
          <i class="fab fa-instagram"></i>
        </a>
      </div> */}
    </div>
  );
}

export default App;
