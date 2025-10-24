import React from "react";
import "./../App.css";

const Skills = () => {
  return (
    <div className="skillsHeroSection">
      {/* Skills & Roles */}
      <div className="skillCard">
        <h1>Skills & Roles</h1>
        <ul>
          <li>Front-End Developer</li>
          <li>MERN Stack Developer</li>
          <li>Back-End Developer</li>
          <li>Full Stack Web Developer</li>
          <li>AI Developer</li>
        </ul>
      </div>

      {/* Core Technologies */}
      <div className="skillCard brown">
        <h1>Core Technologies</h1>
        <ul>
          <li>JavaScript, HTML, CSS</li>
          <li>React.js, Node.js, Express.js</li>
          <li>MongoDB, REST APIs</li>
          <li>Python (AI & Automation)</li>
          <li>C, C++</li>
        </ul>
      </div>

      {/* Front-End */}
      <div className="skillCard">
        <h1>Front-End</h1><br />
        <p>
          I build <b>accessible, responsive, and user-friendly UIs</b> using React.<br /><br />
          My approach includes modern design patterns, smooth animations, and
          performance optimizations to deliver delightful experiences.
        </p>
      </div>

      {/* Back-End */}
      <div className="skillCard brown">
        <h1>Back-End</h1><br />
        <p>
          Experienced in <b>server-side development</b><br /> with Node.js & Express.js,<br />
          including <b>RESTful APIs</b>, MongoDB schema design, authentication<br />
          systems, and third-party integrations for scalable applications.
        </p>
      </div>

      {/* AI & Python */}
      <div className="skillCard">
        <h1>AI & Python</h1><br />
        <p>
          I use Python as my go-to language for<br /> <b>AI features, automation, and
          data processing</b>.<br /><br /> My focus is on creating intelligent, practical solutions
          with machine learning, natural language processing, and automation scripts.
        </p>
      </div>
    </div>
  );
};

export default Skills;
