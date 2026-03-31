import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "Panel administrativo interactivo para gestión de inventario con gráficos en tiempo real y exportación de reportes",
      technologies: ["React", "JavaScript", "CSS", "Node.js"]
    },
    {
      id: 2,
      title: "Blog Colaborativo",
      description: "Plataforma de publicación de artículos con sistema de comentarios, búsqueda avanzada y categorización temática",
      technologies: ["React", "CSS", "Git"]
    },
    {
      id: 3,
      title: "App de Tareas",
      description: "Aplicación productiva con sincronización en tiempo real, etiquetas y filtrado de prioridades",
      technologies: ["React", "JavaScript", "CSS"]
    },
    {
      id: 4,
      title: "Portfolio Personal v1",
      description: "Sitio web profesional responsivo con navegación fluida y sección de blog integrada",
      technologies: ["React", "CSS3", "Node.js", "Git"]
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
