import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaLinkedin,FaPhoneAlt  } from "react-icons/fa";
import { GrLinkNext } from "react-icons/gr";
import myPic from "../assets/MuhammadAli-Pic.jpeg";
import workPic from "../assets/workImage.jpeg"
import "./../App.css"

const Home = () => {
  return (
    <>
    <div className="homeHeroSection">
      <div className="sloganAndName">
        <h1>I'm <div className="name">Muhammad Ali</div></h1>
      </div>
      <div className="profilePic">
       <img src={myPic} alt="Muhammad Ali" />
      </div>
      <Link to="/Projects" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="workSection">
          <div className="workSectionPicDiv">
            <img src={workPic} alt="My Work" />
          </div>
          <p><b>TruthCircles</b> : An AI Powered, Youth Lead, Media Literacy Assistant.</p><hr />
          <p><b>MyCart</b> : An E-commerce Project to fulfill Daily Needs of Individuals.</p><hr />
          <p><b>LiftMate</b> : A Social Platform to Help Daily Travelers from Inexpensive Fares.</p>
        </div>
      </Link>
      <div className="slogon">
        <p>Transforming ideas into intelligent, user-friendly digital solutions — blending modern web technologies with AI innovation to create scalable platforms that make an impact.</p>
      </div>
      <Link to="/Contact" style={{ textDecoration: "none", color: "inherit" }}>
      <div className="homeContactDiv">
        <p>Contact Me</p><GrLinkNext className="arrowIcon"/>
      </div>
      </Link>
      <div className="socialMediaIconDiv">
        <a href="https://www.instagram.com/boxer_ferocious?igsh=MTR3bTBiODdmdGY5dQ=="><p></p><FaInstagram/></a>
        <a href="https://www.facebook.com/share/1CgjLaxr4Y/"><FaFacebook/></a>
        <a href="https://www.linkedin.com/in/muhammad-ali-b2568537b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedin/></a>
        <a href="tel:+923020048966"><FaPhoneAlt/></a>
      </div>
    </div>
    </>
  )
}

export default Home