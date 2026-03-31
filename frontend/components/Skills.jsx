import React from 'react';
import SkillBadge from './SkillBadge';

function Skills() {
  const skills = ["React", "JavaScript", "CSS3", "Node.js", "Git"];
  
  const aboutMe = "Soy un desarrollador Full Stack con 5+ años de experiencia en tecnologías modernas. Especializado en crear interfaces intuitivas y arquitecturas backend escalables. Apasionado por la calidad de código y las mejores prácticas.";

  return (
    <section className="skills">
      <h2>Habilidades</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <SkillBadge key={index} skill={skill} />
        ))}
      </div>
      
      <h2>Sobre mí</h2>
      <p>{aboutMe}</p>
    </section>
  );
}

export default Skills;
