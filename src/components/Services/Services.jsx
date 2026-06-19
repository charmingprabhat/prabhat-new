import "./Services.css";

import {
  FaJava,
  FaReact,
  FaCloud,
  FaDatabase,
  FaServer,
  FaShieldAlt
} from "react-icons/fa";

const Services = () => {

  const services = [
    {
      icon: <FaJava />,
      title: "Java Backend Development",
      desc: "Scalable and secure backend applications using Java & Spring."
    },
    {
      icon: <FaServer />,
      title: "Microservices Architecture",
      desc: "Enterprise-grade microservices with Spring Boot."
    },
    {
      icon: <FaReact />,
      title: "React Frontend Development",
      desc: "Responsive and modern UI with React JS."
    },
    {
      icon: <FaCloud />,
      title: "AWS Deployment",
      desc: "Cloud deployment and CI/CD pipelines."
    },
    {
      icon: <FaDatabase />,
      title: "Database Design",
      desc: "MySQL & PostgreSQL database optimization."
    },
    {
      icon: <FaShieldAlt />,
      title: "Spring Security",
      desc: "JWT Authentication & Authorization."
    }
  ];

  return (
    <section className="services" id="services">

      <h2 className="section-title">
        Services
      </h2>

      <p className="section-subtitle">
        What I can help you build
      </p>

      <div className="services-grid">

        {services.map((service,index)=>(
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;