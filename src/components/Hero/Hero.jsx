import "./Hero.css";
import profile from "../../assets/images/profile.png";

import {
  FaJava,
  FaReact,
  FaDocker,
  FaAws,
} from "react-icons/fa";

import { SiSpringboot, SiApachekafka } from "react-icons/si";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* LEFT */}

      <div className="hero-left">

        <span className="hero-tag">
          👋 Hello, I'm
        </span>

        <h1>Prabhat Kumar</h1>

        <h2>Senior Java Full Stack Developer</h2>

        <p>
          Backend-focused Java Full Stack Developer with
          5.1+ years of experience building scalable
          enterprise applications using Java,
          Spring Boot, Microservices, React JS,
          AWS, Docker and Kafka.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            🚀 Hire Me
          </button>

          <button className="secondary-btn">
            📄 Download Resume
          </button>

        </div>

        <div className="stats-container">

          <div className="stat-card">
            <h3>5.1+</h3>
            <span>Years Experience</span>
          </div>

          <div className="stat-card">
            <h3>35+</h3>
            <span>REST APIs</span>
          </div>

          <div className="stat-card">
            <h3>6+</h3>
            <span>Microservices</span>
          </div>

          <div className="stat-card">
            <h3>15K+</h3>
            <span>Transactions</span>
          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="hero-right">

        <div className="profile-container">

          <div className="glow-ring"></div>

          <img
            src={profile}
            alt="Prabhat Kumar"
            className="profile-img"
          />

        </div>

        <div className="tech-card java">
          <FaJava />
          <span>Java</span>
        </div>

        <div className="tech-card spring">
          <SiSpringboot />
          <span>Spring Boot</span>
        </div>

        <div className="tech-card react">
          <FaReact />
          <span>React JS</span>
        </div>

        <div className="tech-card aws">
          <FaAws />
          <span>AWS</span>
        </div>

        <div className="tech-card docker">
          <FaDocker />
          <span>Docker</span>
        </div>

        <div className="tech-card kafka">
          <SiApachekafka />
          <span>Kafka</span>
        </div>

      </div>

    </section>
  );
};

export default Hero;