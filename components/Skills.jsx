import React from 'react';
import SkillBadge from './SkillBadge';

function Skills() {
  const skills = ["React"];
  // 👆 Utiliza Copilot Autocompletado aquí para completar más skills
  
  const aboutMe = "Soy un desarrollador";
  // 👆 Utiliza Copilot Autocompletado para ampliar esta sección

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
