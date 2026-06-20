import profile from "../../assets/images/profile.png";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

          <div className="about-left">
      <img
        src={profile}
        alt="Prabhat Kumar"
        className="about-image"
      />
    </div>

      <div className="about-right">
        <h2 className="section-title">About Me</h2>

        <p>
          I'm a Java Full Stack Developer with 5.1+
          years of experience building enterprise
          applications using Java, Spring Boot,
          Microservices, React JS, AWS and Docker.
        </p>

        <p>
          I specialize in scalable backend systems,
          REST APIs, authentication, cloud deployment
          and modern frontend development.
        </p>

        <div className="about-highlights">

          <div>
            <h3>5.1+</h3>
            <span>Years Experience</span>
          </div>

          <div>
            <h3>35+</h3>
            <span>REST APIs</span>
          </div>

          <div>
            <h3>6+</h3>
            <span>Microservices</span>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;