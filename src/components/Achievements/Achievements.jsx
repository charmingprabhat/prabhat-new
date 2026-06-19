import "./Achievements.css";
import {
  FaCode,
  FaServer,
  FaCloud,
  FaAward
} from "react-icons/fa";

const Achievements = () => {

  const achievements = [
    {
      icon: <FaAward />,
      number: "5.1+",
      title: "Years Experience",
      desc: "Professional experience in Java Full Stack Development"
    },
    {
      icon: <FaCode />,
      number: "35+",
      title: "REST APIs",
      desc: "Designed and developed enterprise-grade APIs"
    },
    {
      icon: <FaServer />,
      number: "6+",
      title: "Microservices",
      desc: "Built scalable microservices architecture"
    },
    {
      icon: <FaCloud />,
      number: "15K+",
      title: "Transactions",
      desc: "Monthly transactions handled in production"
    }
  ];

  return (
    <section className="achievements" id="achievements">

      <h2 className="section-title">
        Achievements
      </h2>

      <p className="section-subtitle">
        Key milestones and accomplishments throughout my journey
      </p>

      <div className="achievement-grid">

        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>

            <div className="achievement-icon">
              {item.icon}
            </div>

            <h3>{item.number}</h3>

            <h4>{item.title}</h4>

            <p>{item.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Achievements;