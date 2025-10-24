import React, { useRef } from "react";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";
import "./../App.css";
import emailjs from "@emailjs/browser";
const Contact = () => {
  return (
    <div className="contactHeroSection">
      {/* Contact Info */}
      <div className="contactCard">
        <h1>📞 Contact Information</h1>
        <br />
        <br />
        <p className="distance">
          <b>Email:</b> aliofficial.busi@gmail.com
        </p>
        <br />

        <p className="distance">
          <b>Phone:</b> +92 302 0048966
        </p>
        <br />
        <br />
        <br />
        <br />
        <div className="socialMediaIconLink">
          <a href="https://www.instagram.com/boxer_ferocious?igsh=MTR3bTBiODdmdGY5dQ==">
            <p></p>
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com/share/1CgjLaxr4Y/">
            <FaFacebook />
          </a>
          <a href="https://www.linkedin.com/in/muhammad-ali-b2568537b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
            <FaLinkedin />
          </a>
          <a href="tel:+923020048966">
            <FaPhoneAlt />
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contactCard brown">
        <h1>📩 Send Me a Message</h1>
        <ContactForm />
      </div>
    </div>
  );
};

const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("Message Sent! 🚀");
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send message, please try again later.");
        }
      );
  };

  return (
    <form className="contactForm" ref={form} onSubmit={sendEmail}>
      <input type="text" placeholder="Your Name" name="from_name" required />
      <input type="email" placeholder="Your Email" name="from_email" required />
      <input type="text" placeholder="Subject" name="subject" required />
      <textarea
        placeholder="Message"
        rows="5"
        name="message"
        required
      ></textarea>
      <button type="submit">Send Message</button>
    </form>
  );
};

export default Contact;
