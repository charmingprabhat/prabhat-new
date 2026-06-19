import "./Contact.css";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_j1ltnfk",
      "template_dfgnmls",
      form.current,
      "TP7XJcnpmhWpb8Y7G"
    )
    .then(() => {
      alert("Message Sent Successfully");
      form.current.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed To Send Message");
    });
  };

  return (
    <section className="contact" id="contact">

      <h2 className="section-title">
        Contact Me
      </h2>

      <p className="section-subtitle">
        Let's build something amazing together
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <div className="contact-item">
            <FaEnvelope />
            <span>prabhatcse23@gmail.com</span>
          </div>

          <div className="contact-item">
            <FaPhone />
            <span>+91 9801417023</span>
          </div>

          <div className="contact-item">
            <FaGithub />
            <a
              href="https://github.com/charmingprabhat"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>
          </div>

          <div className="contact-item">
            <FaLinkedin />
            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Message"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;