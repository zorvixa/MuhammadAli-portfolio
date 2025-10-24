import React from "react";
import "./../App.css";

const Projects = () => {
  return (
    <div className="projectsHeroSection">
      {/* TruthCircles */}
      <div className="projectCard">
        <h1>TruthCircles</h1>
        <p>
          An <b>AI-powered fact verification assistant</b> designed to combat
          misinformation.<br/> <br/>Users submit suspicious news or claims, and the system
          intelligently <b>crawls the web</b>,<br/> aggregates reliable sources, identifies
          the earliest publication, and generates a <b>transparent verification report</b>.<br/><br/>
        </p>
        <ul>
          <li>Automated source aggregation with citation lists</li>
          <li>Original poster tracing & timeline reconstruction</li>
          <li>AI-generated verdicts with confidence indicators</li>
        </ul><br/>
        <p><b>Tools:</b> React, Node.js, Express, MongoDB, Python (NLP), Web Crawling APIs</p>
      </div>

      {/* MyCart */}
      <div className="projectCard brown">
        <h1>MyCart <br />(E-commerce Website)</h1>
        <p>
          A <b>full-featured e-commerce platform</b> built for speed, scalability, and
          a smooth user experience.<br/><br/> It supports complete shopping workflows including
          product browsing, cart management, checkout, and order tracking.<br/>
        </p>
        <ul>
          <li>Dynamic product catalog with categories and filters</li>
          <li>Shopping cart, secure checkout, and payment gateway integration</li>
          <li>Order management with customer dashboard</li>
        </ul><br/>
        <p><b>Tools:</b> MERN Stack (MongoDB, Express, React, Node.js), Stripe API, TailwindCSS</p>
      </div>

      {/* Portfolio Platform */}
      <div className="projectCard">
        <h1>LiftMate</h1><br /><br />
        <p>
          A <b>Social Working</b> platform to promote <b>Socializem</b> and <b>Brotherhood</b><br /><br />
          A platform where people share rides to travelors who can't afford there fare.
        </p><br />
        <ul>
          <li>Elegant, responsive design with smooth animations</li>
          <li>Integrated project showcase with detailed descriptions</li>
          <li>Contact channels and social media connectivity</li>
        </ul><br />
        <p>(Currently Working on It)</p>
      </div>
    </div>
  );
};

export default Projects;