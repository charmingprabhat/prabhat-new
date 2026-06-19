import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience" id="experience">

      <h2 className="section-title">Experience Timeline</h2>

      <div className="timeline">

        <div className="timeline-card">
          <h3>Senior Java Full Stack Developer</h3>
          <span>2023 - Present</span>

          <p>
            Building Microservices, Spring Boot APIs,
            React applications and AWS deployments.
          </p>
        </div>

        <div className="timeline-card">
          <h3>Java Developer</h3>
          <span>2021 - 2023</span>

          <p>
            Worked on enterprise banking and
            ecommerce applications.
          </p>
        </div>

        <div className="timeline-card">
          <h3>Software Engineer</h3>
          <span>2019 - 2021</span>

          <p>
            Developed backend services and REST APIs.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Experience;