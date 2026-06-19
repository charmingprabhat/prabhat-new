import "./Projects.css";

const Projects = () => {

  const projects = [
    {
      title:"E-Commerce Application",
      tech:"Spring Boot, React JS, MySQL",
      desc:"Complete ecommerce platform with authentication, payment integration and admin dashboard."
    },
    {
      title:"MeetX Video Conference",
      tech:"Spring Boot, React, WebSocket",
      desc:"Real-time video conferencing platform with chat and meeting rooms."
    },
    {
      title:"Smart Contact Manager",
      tech:"Spring Boot, Thymeleaf, MySQL",
      desc:"Contact management system with secure authentication and role management."
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2 className="projects-title">
        Featured Projects
      </h2>

      <p className="projects-subtitle">
        Some of my recent work and professional projects
      </p>

      <div className="project-grid">

        {projects.map((project,index)=>(
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <span>{project.tech}</span>

            <button>
              View Project
            </button>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Projects;