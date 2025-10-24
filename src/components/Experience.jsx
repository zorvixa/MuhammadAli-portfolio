import React from "react";
import "./../App.css";

const Experience = () => {
  return (
    <div className="experienceHeroSection">
      {/* Experience at Incubation Center */}
      <div className="experienceCard brown">
        <h1>Front-End Developer(Intern) — Incubation Center, UET Lahore</h1>
        <p>
          Collaborated with startups and teams to design and develop modern,
          responsive web applications.<br /><br /> Contributed to creating clean and 
          user-focused UIs while ensuring performance, accessibility, and 
          scalability.<br /><br /> Gained hands-on experience in client meetings, project 
          discussions, and adapting solutions based on business requirements.
        </p>
      </div>

      {/* Self Projects */}
      <div className="experienceCard brown">
        <h1>Independent Projects</h1><br /><br /><br /><br />
        <p>
          Actively worked on <b>self-initiated projects</b><br /> including AI-powered 
          applications,<br /> e-commerce platforms, <br />Social Working Platforms and portfolio systems.<br /><br /> These 
          projects strengthened my ability<br /> to handle <b>end-to-end development</b> 
          — from UI/UX design to backend APIs and database integrations.
        </p>
      </div>

      {/* Communication Skills */}
      <div className="experienceCard brown">
        <h1>Languages & Communication</h1><br /><br /><br />
        <p>
          Skilled in <b>English (fluent)</b> and <b>Urdu</b>,<br /> with experience in 
          explaining technical solutions to non-technical stakeholders.<br /><br /> Strong 
          collaboration and communication skills gained from working with clients, 
          startups, and academic peers.
        </p>
      </div>
    </div>
  );
};

export default Experience;
