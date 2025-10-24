import React from "react";
import "./../App.css";

const About = () => {
  return (
    <div className="aboutHeroSection">
      {/* About Me */}
      <div className="aboutCard aboutMe">
        <h1>About</h1>
        <p>
          My name is <b>Muhammad Ali</b>.<br/><br/> I am currently a <b>BS Computer Science</b> student
          at <b>NCBA&E</b>.<br/><br/>I am a Technophile Individual.<br/> I live in <b>Gulshan-e-Ravi, Lahore, Pakistan</b>.
        </p>
      </div>

      {/* What I Do */}
      <div className="aboutCard whatIDo">
        <h1>What I Do</h1>
        <p>
          I am a <b>Full Stack Web Developer (MERN)</b> and <b>Python Developer</b>{" "}
          with a deep interest in <b>Artificial Intelligence</b>.<br/><br/> I build performant
          front-ends in <b>React</b>, robust <b>Node/Express</b> backends, and
          data-driven <b>Python</b> services focused on AI-driven features.
        </p>
      </div>

      {/* Core Interests */}
      <div className="aboutCard CoreInterests">
        <h1>Core Interests</h1>
        <ul>
          <li>Applied AI for information verification and automation</li>
          <li>End-to-end product engineering from UI to databases</li>
          <li>Clean, maintainable code and delightful user experiences</li>
        </ul>
      </div>

      {/* Languages & Communication */}
      <div className="aboutCard languages">
        <h1>Languages & Communication</h1>
        <p>
          <b>English</b> (fluent) and <b>Urdu(Native)</b>.<br/><br/> Comfortable collaborating with
          clients and stakeholders.
        </p>
      </div>

      {/* Education */}
      <div className="aboutCard education">
        <h1>Education</h1><br/> 
        <ul>
          <li><b>BSCS</b> — NCBA&E  (Currently Enrolled)</li>
          <li><b>ICS</b>--Punjab College(2024)</li>
          <li><b>Matric</b>--American Lycetuff (High School) (2022)</li>
        </ul>
      </div>
    </div>
  );
};

export default About;