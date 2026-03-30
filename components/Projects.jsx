import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Proyecto 1",
      description: "Descripción del proyecto",
      technologies: ["React", "CSS"]
    }
  ];

  return (
    <section className="projects">
      <h2>Mis Proyectos</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
