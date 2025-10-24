import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import "./App.css";

const App = () => {
  return (
    <Router>
      {/* Navbar always visible */}
      <div className="navbar">
        <div className="logo">
          <h1>Portfolio.</h1>
        </div>
        <nav>
          <Link to="/"><p className="tabs">Home</p></Link>
          <Link to="/About"><p className="tabs">About</p></Link>
          <Link to="/Skills"><p className="tabs">Skills</p></Link>
          <Link to="/Projects"><p className="tabs">Projects</p></Link>
          <Link to="/Experience"><p className="tabs">Experience</p></Link>
          <Link to="/Contact"><p className="tabs">Contact</p></Link>
        </nav>
      </div>

      {/* Page content below navbar */}
      <div className="page-content">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Experience" element={<Experience />} />
          <Route path="/Skills" element={<Skills />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </div>

      <footer>
        <div className="rightsFooter">
          <p>@muhammadAli-Portfolio All Rights Reserved</p>
        </div>
      </footer>
    </Router>
  );
};

export default App;
