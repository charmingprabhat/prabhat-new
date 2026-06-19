import "./Skills.css";

import {
  FaJava,
  FaReact,
  FaDocker,
  FaAws,
  FaGithub,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiApachekafka,
  SiMysql,
  SiPostgresql,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { icon: <FaJava />, name: "Java" },
    { icon: <SiSpringboot />, name: "Spring Boot" },
    { icon: <FaReact />, name: "React JS" },
    { icon: <FaAws />, name: "AWS" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <SiApachekafka />, name: "Kafka" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <FaGithub />, name: "GitHub" },
  ];

  return (
    <section className="skills" id="skills">

      <h2 className="section-title">Tech Expertise</h2>

      <p className="skills-subtitle">
        Technologies I use for building scalable
        enterprise applications.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill.icon}
            <span>{skill.name}</span>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;